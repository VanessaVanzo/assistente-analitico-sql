import { validarSQL } from '../validarSQL.js';

const consultas = [
    'SELECT nome FROM alunos;',
    'SELECT * FROM cursos;',
    'DELETE FROM alunos;',
    'DROP TABLE alunos;',
    'SELECT * FROM alunos; DELETE FROM cursos;'
];

for (const sql of consultas) {
    console.log('\nConsulta:', sql);

    try {
        validarSQL(sql);
        console.log('Resultado: SQL aprovado!');

    } catch (erro) {
        console.log('Resultado: SQL bloqueado!');
        console.log('Motivo:', erro.message);
    }
}