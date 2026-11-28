import { obterContextoBanco } from '../database/obterContextoBanco.js';
import { gerarPromptSQL } from '../prompts/gerarPromptSQL.js';
import { pool } from '../config/database.js';

async function testarPromptSQL() {
    try {
        const contexto = await obterContextoBanco();

        const pergunta = 'Quais são os nomes dos alunos cadastrados?';

        const prompt = gerarPromptSQL(pergunta, contexto);

        console.log('Prompt enviado para a IA:\n');
        console.log(prompt);

    } catch (erro) {
        console.error('Erro ao gerar prompt:', erro.message);

    } finally {
        await pool.end();
    }
}

testarPromptSQL();