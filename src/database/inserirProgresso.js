
import { pool } from '../config/database.js';

async function inserirProgresso() {
    try {
        const sql = `
            INSERT INTO progresso (aluno_id, curso_id, percentual)
            VALUES
                (1, 1, 75),
                (2, 2, 40),
                (3, 3, 100),
                (4, 4, 10);
        `;

        await pool.query(sql);

        console.log('Progressos cadastrados com sucesso!');

    } catch (erro) {
        console.error('Erro ao inserir progresso:', erro.message);

    } finally {
        await pool.end();
    }
}

inserirProgresso();
