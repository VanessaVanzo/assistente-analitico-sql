
import { obterEstruturaBanco } from '../database/obterEstruturaBanco.js';
import { formatarEstruturaBanco } from '../database/formatarEstruturaBanco.js';
import { pool } from '../config/database.js';

async function testarFormatacaoBanco() {
    try {
        const estrutura = await obterEstruturaBanco();

        const textoFormatado = formatarEstruturaBanco(estrutura);

        console.log('Contexto do banco para a IA:\n');
        console.log(textoFormatado);

    } catch (erro) {
        console.error('Erro ao formatar estrutura:', erro.message);

    } finally {
        await pool.end();
    }
}

testarFormatacaoBanco();
