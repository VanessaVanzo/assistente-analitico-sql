
export function gerarPromptSQL(estado, contextoBanco) {

    const perguntaAtual = estado.isMultistep
        ? estado.subquestions[estado.currentStep]
        : estado.question;

    return `
Você é um especialista em bancos de dados PostgreSQL.

Sua tarefa é transformar perguntas em linguagem natural
em consultas SQL.

ESTRUTURA DO BANCO DE DADOS:
${contextoBanco}

PERGUNTA:
${perguntaAtual}


REGRAS:
1. Gere somente consultas SQL.
2. Utilize apenas tabelas e colunas existentes na estrutura informada.
3. Não invente nomes de tabelas ou colunas.
4. Gere apenas comandos SELECT.
5. Não utilize comandos que modifiquem dados.
6. Não inclua explicações ou comentários.
7. Gere uma consulta que responda à pergunta apresentada.

Retorne somente um JSON válido, seguindo esta estrutura:

{
    "query": "consulta SQL gerada"
}
`;
}

