
import { responderPergunta } from '../responderPergunta.js';
import { pool } from '../config/database.js';

try {
    const pergunta = 'Quais cursos estão disponíveis e seus respectivos preços?';
    const resposta = await responderPergunta(pergunta);

    console.log('\nPergunta:');
    console.log(resposta.pergunta);

    console.log('\nPlanejamento:');
    console.log(JSON.stringify(resposta.planejamento, null, 4));

    console.log('\nSQL gerado pela IA:');
    console.log(resposta.sql);

    console.log('\nResultado do banco:');
    console.table(resposta.resultado);

} catch (erro) {
    console.error('Erro:', erro.message);
} finally {
    await pool.end();
}
