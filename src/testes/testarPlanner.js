
import { planejarPergunta } from '../planejarPergunta.js';

const pergunta = 'Identifique os alunos que compraram cursos. Depois, verifique quais desses alunos ainda não concluíram seus cursos e apresente seus nomes.';
const planejamento = await planejarPergunta(pergunta);

console.log('\nPlanejamento gerado pela IA:\n');
console.log(JSON.stringify(planejamento, null, 4));
