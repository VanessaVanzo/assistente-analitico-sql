import { app } from './grafo.js';
import readline from 'node:readline/promises';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function iniciar() {
    try {
        const pergunta = await rl.question(
            '\nDigite sua pergunta sobre os dados: '
        );

        if (!pergunta.trim()) {
            console.log('Informe uma pergunta.');
            return;
        }

        console.log('\nAnalisando sua pergunta...\n');

        const resultado = await app.invoke({
            question: pergunta
        });

        console.log('\nResposta:');
        console.log(resultado.resposta);

    } catch (erro) {
        console.error('\nErro ao processar a pergunta:', erro.message);
    } finally {
        rl.close();
    }
}

iniciar();