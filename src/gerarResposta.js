
import { modelo } from './config/modelo.js';

export async function gerarResposta(prompt) {
    const resposta = await modelo.invoke(prompt);

    return resposta.content;
}
