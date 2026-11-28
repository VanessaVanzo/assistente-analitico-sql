
export function formatarEstruturaBanco(estrutura) {
    const tabelas = {};

    for (const coluna of estrutura) {
        const nomeTabela = coluna.table_name;

        if (!tabelas[nomeTabela]) {
            tabelas[nomeTabela] = [];
        }

        tabelas[nomeTabela].push(
            `${coluna.column_name}: ${coluna.data_type}`
        );
    }

    return Object.entries(tabelas)
        .map(([nome, colunas]) => {
            return `Tabela: ${nome}\n${colunas.join('\n')}`;
        })
        .join('\n\n');
}
