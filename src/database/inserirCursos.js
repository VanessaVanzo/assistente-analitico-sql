
import { pool } from '../config/database.js';

async function inserirCursos() {
    try {
        const sql = `
            INSERT INTO cursos (nome, categoria, preco)
            VALUES
                ('JavaScript do Zero', 'Programação', 299.90),
                ('Python para Iniciantes', 'Programação', 349.90),
                ('SQL e Banco de Dados', 'Banco de Dados', 249.90),
                ('Inteligência Artificial', 'Inteligência Artificial', 499.90);
        `;

        await pool.query(sql);

        console.log('Cursos cadastrados com sucesso!');

    } catch (erro) {
        console.error('Erro ao inserir cursos:', erro.message);

    } finally {
        await pool.end();
    }
}

inserirCursos();
