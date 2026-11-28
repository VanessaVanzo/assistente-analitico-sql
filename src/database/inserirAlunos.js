
import { pool } from '../config/database.js';

async function inserirAlunos() {
    try {
        const sql = `
            INSERT INTO alunos (nome, idade, email)
            VALUES
                ('Ana Silva', 25, 'ana@email.com'),
                ('Carlos Souza', 32, 'carlos@email.com'),
                ('Mariana Costa', 28, 'mariana@email.com'),
                ('Pedro Santos', 35, 'pedro@email.com');
        `;

        await pool.query(sql);

        console.log('Alunos cadastrados com sucesso!');

    } catch (erro) {
        console.error('Erro ao inserir alunos:', erro.message);

    } finally {
        await pool.end();
    }
}

inserirAlunos();
