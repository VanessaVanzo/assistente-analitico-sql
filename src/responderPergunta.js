
import { obterContextoBanco } from './database/obterContextoBanco.js';
import { gerarPromptSQL } from './prompts/gerarPromptSQL.js';
import { gerarSQL } from './gerarSQL.js';
import { executarSQL } from './executarSQL.js';
import { planejarPergunta } from './planejarPergunta.js';
import {
    estadoInicial,
    atualizarEstadoComPlanejamento,
    atualizarEstadoComSQL
} from './estado.js';

export async function responderPergunta(pergunta) {

    // 1. Analisa a pergunta
    const planejamento = await planejarPergunta(pergunta);

    // 2. Inicializa o estado
    const estado = {
        ...estadoInicial,
        question: pergunta
    };

    // 3. Atualiza o estado com o planejamento
    const estadoAtualizado = atualizarEstadoComPlanejamento(
        estado,
        planejamento
    );

    // 4. Obtém a estrutura do banco
    const contexto = await obterContextoBanco();

    // 5. Gera o prompt SQL com base no estado
    const prompt = gerarPromptSQL(estadoAtualizado, contexto);

    // 6. Gera a consulta SQL
    const sql = await gerarSQL(prompt);

    // 7. Atualiza o estado com o SQL gerado
    const estadoComSQL = atualizarEstadoComSQL(
        estadoAtualizado,
        sql
    );


    // 8. Executa a consulta
    const resultado = await executarSQL(sql);

    return {
        pergunta,
        planejamento: estadoComSQL,
        sql,
        resultado
    };
}
