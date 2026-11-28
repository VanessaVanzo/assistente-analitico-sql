import { obterContextoBanco } from '../database/obterContextoBanco.js';
import { pool } from '../config/database.js';

async function testarContextoBanco() {
    try {
        const contexto = await obterContextoBanco();

        console.log('Contexto recuperado para a IA:\n');
        console.log(contexto);

    } catch (erro) {
        console.error('Erro ao obter contexto:', erro.message);

    } finally {
        await pool.end();
    }
}

testarContextoBanco();