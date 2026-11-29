import { app } from '../grafo.js';
import { pool } from '../config/database.js';

try {
const pergunta = 'Quais são os nomes de todos os cursos cadastrados?';    const resultado = await app.invoke({
        question: pergunta
    });

    console.log('\nPergunta:');
    console.log(resultado.question);

    console.log('\nSQL gerado:');
    console.log(resultado.query);

    console.log('\nQuantidade de etapas:', resultado.currentStep + 1);

    console.log('\nSQLs gerados em cada etapa:');
    console.table(resultado.subqueries);

    console.log('\nResultados de todas as etapas:');
    console.log(JSON.stringify(resultado.resultados, null, 2));

    console.log('\nResultado do banco:');
    console.table(resultado.resultado);

    console.log('\nResposta final da IA:');
console.log(resultado.resposta);

} catch (erro) {
    console.error('Erro:', erro.message);
} finally {
    await pool.end();
}