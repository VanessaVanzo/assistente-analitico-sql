
import { obterEstruturaBanco } from '../database/obterEstruturaBanco.js';
import { pool } from '../config/database.js';

async function testarEstruturaBanco() {
    try {
        const estrutura = await obterEstruturaBanco();

        console.log('Estrutura do banco de dados:');
        console.table(estrutura);

    } catch (erro) {
        console.error('Erro ao consultar estrutura:', erro.message);

    } finally {
        await pool.end();
    }
}

testarEstruturaBanco();
