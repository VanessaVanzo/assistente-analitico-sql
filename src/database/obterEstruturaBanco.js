
import { pool } from '../config/database.js';

export async function obterEstruturaBanco() {
    const sql = `
        SELECT
            table_name,
            column_name,
            data_type
        FROM information_schema.columns
        WHERE table_schema = 'public'
        ORDER BY table_name, ordinal_position;
    `;

    const resultado = await pool.query(sql);

    return resultado.rows;
}
