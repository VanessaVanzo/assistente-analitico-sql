
import { pool } from '../config/database.js';

async function inserirCompras() {
    try {
        const sql = `
            INSERT INTO compras
                (aluno_id, curso_id, valor_pago, status, forma_pagamento)
            VALUES
                (1, 1, 299.90, 'pago', 'Cartão de crédito'),
                (2, 2, 349.90, 'pago', 'Pix'),
                (3, 3, 249.90, 'pago', 'Cartão de crédito'),
                (4, 4, 499.90, 'pendente', 'Boleto');
        `;

        await pool.query(sql);

        console.log('Compras cadastradas com sucesso!');

    } catch (erro) {
        console.error('Erro ao inserir compras:', erro.message);

    } finally {
        await pool.end();
    }
}

inserirCompras();
