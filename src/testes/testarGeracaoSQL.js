import { obterContextoBanco } from '../database/obterContextoBanco.js';
import { gerarPromptSQL } from '../prompts/gerarPromptSQL.js';
import { gerarSQL } from '../gerarSQL.js';
import { pool } from '../config/database.js';

async function testarGeracaoSQL() {
    try {
        const contexto = await obterContextoBanco();

        const pergunta = 'Quais são os nomes dos alunos cadastrados?';

        const prompt = gerarPromptSQL(pergunta, contexto);

        const sql = await gerarSQL(prompt);

        console.log('SQL gerado pela IA:\n');
        console.log(sql);

    } catch (erro) {
        console.error('Erro ao gerar SQL:', erro.message);

    } finally {
        await pool.end();
    }
}

testarGeracaoSQL();