
import { obterEstruturaBanco } from './obterEstruturaBanco.js';
import { formatarEstruturaBanco } from './formatarEstruturaBanco.js';

export async function obterContextoBanco() {
    const estrutura = await obterEstruturaBanco();

    const contexto = formatarEstruturaBanco(estrutura);

    return contexto;
}
