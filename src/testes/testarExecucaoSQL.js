import { executarSQL } from '../executarSQL.js';
import { pool } from '../config/database.js';

async function testarExecucaoSQL() {
    try {
        const sql = 'SELECT nome FROM alunos;';

        const resultado = await executarSQL(sql);

        console.log('Resultado da consulta:\n');
        console.table(resultado);

    } catch (erro) {
        console.error('Erro ao executar SQL:', erro.message);

    } finally {
        await pool.end();
    }
}

testarExecucaoSQL();