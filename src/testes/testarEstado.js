
import { planejarPergunta } from '../planejarPergunta.js';
import { estadoInicial, atualizarEstadoComPlanejamento } from '../estado.js';

const pergunta = 'Identifique os alunos que compraram cursos. Depois, verifique quais desses alunos ainda não concluíram seus cursos e apresente seus nomes.';
const planejamento = await planejarPergunta(pergunta);

const estado = {
    ...estadoInicial,
    question: pergunta
};

const novoEstado = atualizarEstadoComPlanejamento(
    estado,
    planejamento
);

console.log('\nEstado atualizado:\n');
console.log(JSON.stringify(novoEstado, null, 4));
