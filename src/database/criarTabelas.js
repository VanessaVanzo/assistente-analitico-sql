
import { readFile } from 'node:fs/promises';
import { pool } from '../config/database.js';

async function criarTabelas() {
    try {
        const caminhoSchema = new URL('./schema.sql', import.meta.url);

        const sql = await readFile(caminhoSchema, 'utf-8');

        await pool.query(sql);

        console.log('Tabelas criadas com sucesso!');

    } catch (erro) {
        console.error('Erro ao criar tabelas:', erro.message);

    } finally {
        await pool.end();
    }
}

criarTabelas();
