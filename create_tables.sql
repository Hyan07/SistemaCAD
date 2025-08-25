CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    login VARCHAR(50) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL,
    nivel_acesso ENUM('comum', 'administrador') DEFAULT 'comum'
);

CREATE TABLE viaturas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    prefixo VARCHAR(50) NOT NULL UNIQUE,
    placa VARCHAR(10) NOT NULL UNIQUE,
    modelo VARCHAR(100) NOT NULL,
    situacao VARCHAR(100)
);

CREATE TABLE tipos_ocorrencia (
    id INT AUTO_INCREMENT PRIMARY KEY,
    descricao VARCHAR(255) NOT NULL UNIQUE
);

CREATE TABLE equipes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome_agente1 VARCHAR(255) NOT NULL,
    nome_agente2 VARCHAR(255),
    nome_agente3 VARCHAR(255)
);

CREATE TABLE ocorrencias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    data_hora DATETIME DEFAULT CURRENT_TIMESTAMP,
    tipo_ocorrencia_id INT,
    local_endereco VARCHAR(255) NOT NULL,
    local_bairro VARCHAR(100) NOT NULL,
    local_cidade VARCHAR(100) NOT NULL,
    viatura_id INT,
    equipe_id INT,
    detalhes TEXT,
    FOREIGN KEY (tipo_ocorrencia_id) REFERENCES tipos_ocorrencia(id),
    FOREIGN KEY (viatura_id) REFERENCES viaturas(id),
    FOREIGN KEY (equipe_id) REFERENCES equipes(id)
);

