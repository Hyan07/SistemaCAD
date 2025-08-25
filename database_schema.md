## Esquema do Banco de Dados (MySQL)

### Tabela: `usuarios`
- `id` (INT, PRIMARY KEY, AUTO_INCREMENT)
- `nome` (VARCHAR(255), NOT NULL)
- `login` (VARCHAR(50), NOT NULL, UNIQUE)
- `senha` (VARCHAR(255), NOT NULL)
- `nivel_acesso` (ENUM('comum', 'administrador'), DEFAULT 'comum')

### Tabela: `viaturas`
- `id` (INT, PRIMARY KEY, AUTO_INCREMENT)
- `prefixo` (VARCHAR(50), NOT NULL, UNIQUE)
- `placa` (VARCHAR(10), NOT NULL, UNIQUE)
- `modelo` (VARCHAR(100), NOT NULL)
- `situacao` (VARCHAR(100))

### Tabela: `tipos_ocorrencia`
- `id` (INT, PRIMARY KEY, AUTO_INCREMENT)
- `descricao` (VARCHAR(255), NOT NULL, UNIQUE)

### Tabela: `equipes`
- `id` (INT, PRIMARY KEY, AUTO_INCREMENT)
- `nome_agente1` (VARCHAR(255), NOT NULL)
- `nome_agente2` (VARCHAR(255))
- `nome_agente3` (VARCHAR(255))

### Tabela: `ocorrencias`
- `id` (INT, PRIMARY KEY, AUTO_INCREMENT)
- `data_hora` (DATETIME, DEFAULT CURRENT_TIMESTAMP)
- `tipo_ocorrencia_id` (INT, FOREIGN KEY REFERENCES `tipos_ocorrencia`(id))
- `local_endereco` (VARCHAR(255), NOT NULL)
- `local_bairro` (VARCHAR(100), NOT NULL)
- `local_cidade` (VARCHAR(100), NOT NULL)
- `viatura_id` (INT, FOREIGN KEY REFERENCES `viaturas`(id))
- `equipe_id` (INT, FOREIGN KEY REFERENCES `equipes`(id))
- `detalhes` (TEXT)


