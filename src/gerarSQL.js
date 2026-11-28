
import { modelo } from './config/modelo.js';
import { validarSQL } from './validarSQL.js';

export async function gerarSQL(prompt) {
    const resposta = await modelo.invoke(prompt);

    let conteudo = resposta.content.trim();

    conteudo = conteudo
        .replace(/^```json\s*/i, '')
        .replace(/^```\s*/, '')
        .replace(/\s*```$/, '');

    const dados = JSON.parse(conteudo);

    const sql = dados.query;

    validarSQL(sql);

    return sql;
}
