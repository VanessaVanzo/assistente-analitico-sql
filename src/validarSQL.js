export function validarSQL(sql) {
    const consulta = sql.trim();

    if (!consulta) {
        throw new Error('A IA não retornou uma consulta SQL.');
    }

    // Permite apenas consultas que começam com SELECT ou WITH.
    if (!/^(SELECT|WITH)\b/i.test(consulta)) {
        throw new Error('Apenas consultas SELECT são permitidas.');
    }

    // Bloqueia comandos perigosos.
    const comandosProibidos = /\b(INSERT|UPDATE|DELETE|DROP|ALTER|TRUNCATE|CREATE|GRANT|REVOKE)\b/i;

    if (comandosProibidos.test(consulta)) {
        throw new Error('A consulta contém um comando não permitido.');
    }

    // Bloqueia múltiplas instruções.
    const semPontoEVirgulaFinal = consulta.replace(/;\s*$/, '');

    if (semPontoEVirgulaFinal.includes(';')) {
        throw new Error('Apenas uma instrução SQL é permitida.');
    }

    return true;
}