
export function gerarPromptResposta(pergunta, resultados) {
    return `
Você é um assistente de análise de dados.

Sua tarefa é responder à pergunta do usuário
utilizando os resultados das consultas SQL.

PERGUNTA DO USUÁRIO:
${pergunta}

RESULTADOS DAS CONSULTAS:
${JSON.stringify(resultados, null, 2)}

REGRAS:
1. Responda com base apenas nos resultados apresentados.
2. Não invente informações.
3. Se os resultados estiverem vazios, informe isso ao usuário.
4. Apresente uma resposta clara e objetiva.
5. Não mostre comandos SQL.

Gere a resposta em linguagem natural.
`;
}
