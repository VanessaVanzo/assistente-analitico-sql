
import { modelo } from './config/modelo.js';
import { gerarPromptPlanner } from './prompts/gerarPromptPlanner.js';

export async function planejarPergunta(pergunta) {
    const prompt = gerarPromptPlanner(pergunta);

    const resposta = await modelo.invoke(prompt);

    let conteudo = resposta.content.trim();

    // Remove os marcadores de bloco Markdown, caso existam.
    conteudo = conteudo
        .replace(/^```json\s*/i, '')
        .replace(/^```\s*/, '')
        .replace(/\s*```$/, '');

    const planejamento = JSON.parse(conteudo);

    return planejamento;
}
