import { StateGraph, START, END, Annotation } from '@langchain/langgraph';
import { planejarPergunta } from './planejarPergunta.js';
import { obterContextoBanco } from './database/obterContextoBanco.js';
import { gerarPromptSQL } from './prompts/gerarPromptSQL.js';
import { gerarSQL } from './gerarSQL.js';
import { executarSQL } from './executarSQL.js';
import { estadoInicial } from './estado.js';
import { gerarPromptResposta } from './prompts/gerarPromptResposta.js';
import { gerarResposta } from './gerarResposta.js';



const EstadoGrafo = Annotation.Root({
    question: Annotation({
        default: () => estadoInicial.question
    }),
    isMultistep: Annotation({
        default: () => estadoInicial.isMultistep
    }),
    subquestions: Annotation({
        default: () => estadoInicial.subquestions
    }),
    currentStep: Annotation({
        default: () => estadoInicial.currentStep
    }),
    query: Annotation({
        default: () => estadoInicial.query
    }),
    subqueries: Annotation({
        default: () => estadoInicial.subqueries
    }),
    resultado: Annotation({
        default: () => estadoInicial.resultado
    }),
    resultados: Annotation({
        default: () => estadoInicial.resultados
    }),
    resposta: Annotation({
        default: () => estadoInicial.resposta
    })
});

async function noPlanejar(estado) {
    const planejamento = await planejarPergunta(estado.question);
    console.log('\nPlanejamento:');
    console.log(JSON.stringify(planejamento, null, 2));

    return {
        isMultistep: planejamento.isMultistep,
        subquestions: planejamento.subquestions,
        currentStep: 0
    };
}

async function noGerarSQL(estado) {
    const contexto = await obterContextoBanco();

    const prompt = gerarPromptSQL(estado, contexto);

    const sql = await gerarSQL(prompt);

    console.log('\nEtapa:', estado.currentStep + 1);
    console.log('Subpergunta:', estado.subquestions[estado.currentStep]);
    console.log('SQL gerado:', sql);

    return {
        query: sql,
        subqueries: estado.isMultistep
            ? [...(estado.subqueries ?? []), sql]
            : (estado.subqueries ?? [])
    };
}

async function noExecutarSQL(estado) {
    const resultado = await executarSQL(estado.query);

    return {
        resultado,
        resultados: estado.isMultistep
            ? [...(estado.resultados ?? []), resultado]
            : [resultado]
    };
}

async function noResponder(estado) {
    const prompt = gerarPromptResposta(
        estado.question,
        estado.resultados
    );

    const resposta = await gerarResposta(prompt);

    return {
        resposta
    };
}



function decidirFluxo(estado) {
    if (estado.isMultistep) {
        return 'multistep';
    }

    return 'simples';
}

function verificarProximaEtapa(estado) {
    if (estado.currentStep + 1 < estado.subquestions.length) {
        return 'continuar';
    }

    return 'finalizar';
}

function avancarEtapa(estado) {
    return {
        currentStep: estado.currentStep + 1
    };
}

const grafo = new StateGraph(EstadoGrafo)
    .addNode('planejar', noPlanejar)
    .addNode('gerarSQL', noGerarSQL)
    .addNode('executarSQL', noExecutarSQL)
    .addNode('avancarEtapa', avancarEtapa)
    .addNode('responder', noResponder)

    .addEdge(START, 'planejar')
    .addConditionalEdges(
        'planejar',
        decidirFluxo,
        {
            simples: 'gerarSQL',
            multistep: 'gerarSQL'
        }
    )
    .addEdge('gerarSQL', 'executarSQL')
    .addConditionalEdges(
        'executarSQL',
        verificarProximaEtapa,
        {
            continuar: 'avancarEtapa',
            finalizar: 'responder'
        }
    )
    .addEdge('avancarEtapa', 'gerarSQL')
    .addEdge('responder', END);





export const app = grafo.compile();