# Assistente Analítico SQL com IA

Assistente inteligente que utiliza Inteligência Artificial para interpretar perguntas em linguagem natural, gerar consultas SQL e consultar dados em um banco PostgreSQL.

## Tecnologias utilizadas

- Node.js
- JavaScript (ES Modules)
- LangChain
- LangGraph
- OpenRouter
- PostgreSQL
- Docker

## Funcionalidades

- Interpretação de perguntas em linguagem natural.
- Planejamento de consultas simples ou complexas.
- Divisão de perguntas complexas em subperguntas.
- Geração de consultas SQL com IA.
- Validação das consultas, permitindo apenas comandos `SELECT`.
- Execução das consultas no PostgreSQL.
- Geração de respostas em linguagem natural com base nos resultados.

## Pré-requisitos

- Node.js
- npm
- Docker e Docker Compose
- Chave de API da OpenRouter

## Instalação

Clone o repositório:

```bash
git clone https://github.com/VanessaVanzo/assistente-analitico-sql.git
```

Entre na pasta:

```bash
cd assistente-analitico-sql
```

Instale as dependências:

```bash
npm install
```

## Configuração

Crie um arquivo `.env` na raiz do projeto:

```env
DB_HOST=localhost
DB_PORT=5434
DB_NAME=assistente_analitico
DB_USER=admin
DB_PASSWORD=sua_senha
OPENROUTER_API_KEY=sua_chave_openrouter
```

Substitua os valores de exemplo pelas suas configurações locais.

## Banco de dados

O projeto utiliza PostgreSQL 16 em um container Docker.

Para iniciar o banco:

```bash
docker compose up -d
```

A configuração utiliza a porta `5434` no computador e mantém os dados em um volume persistente.

## Executando a aplicação

Com o banco de dados configurado e iniciado:

```bash
npm start
```

Digite uma pergunta sobre os dados cadastrados e aguarde a análise da IA.

## Objetivo do projeto

Aplicar conceitos de Engenharia de IA, LangChain e LangGraph na construção de um assistente capaz de transformar perguntas em linguagem natural em consultas SQL e respostas analíticas.