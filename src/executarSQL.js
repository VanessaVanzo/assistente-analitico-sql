import { pool } from './config/database.js';

export async function executarSQL(sql) {
    const resultado = await pool.query(sql);

    return resultado.rows;
}