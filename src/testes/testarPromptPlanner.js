
import { gerarPromptPlanner } from '../prompts/gerarPromptPlanner.js';

const pergunta = 'Quais cursos estão disponíveis e quanto cada um custa?';

const prompt = gerarPromptPlanner(pergunta);

console.log('Prompt gerado:\n');
console.log(prompt);
