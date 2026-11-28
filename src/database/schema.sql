CREATE TABLE alunos (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    idade INTEGER,
    email VARCHAR(150) UNIQUE NOT NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE cursos (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    categoria VARCHAR(100) NOT NULL,
    preco DECIMAL(10, 2) NOT NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE compras (
    id SERIAL PRIMARY KEY,
    aluno_id INTEGER NOT NULL,
    curso_id INTEGER NOT NULL,
    data_compra TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    valor_pago DECIMAL(10, 2) NOT NULL,
    status VARCHAR(30) NOT NULL,
    forma_pagamento VARCHAR(50),

    CONSTRAINT fk_compras_alunos
        FOREIGN KEY (aluno_id) REFERENCES alunos(id),

    CONSTRAINT fk_compras_cursos
        FOREIGN KEY (curso_id) REFERENCES cursos(id)
);

CREATE TABLE progresso (
    id SERIAL PRIMARY KEY,
    aluno_id INTEGER NOT NULL,
    curso_id INTEGER NOT NULL,
    percentual DECIMAL(5, 2) NOT NULL DEFAULT 0,
    atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_progresso_alunos
        FOREIGN KEY (aluno_id) REFERENCES alunos(id),

    CONSTRAINT fk_progresso_cursos
        FOREIGN KEY (curso_id) REFERENCES cursos(id),

    CONSTRAINT chk_percentual
        CHECK (percentual >= 0 AND percentual <= 100),

    CONSTRAINT uq_progresso_aluno_curso
        UNIQUE (aluno_id, curso_id)
);