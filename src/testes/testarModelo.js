
import { modelo } from '../config/modelo.js';

async function testarModelo() {
    try {
        const resposta = await modelo.invoke(
            'Explique brevemente o que é um banco de dados relacional.'
        );

        console.log('Resposta da IA:');
        console.log(resposta.content);

    } catch (erro) {
        console.error('Erro ao consultar o modelo:', erro.message);
    }
}

testarModelo();
