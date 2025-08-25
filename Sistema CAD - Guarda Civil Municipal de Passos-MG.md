# Sistema CAD - Guarda Civil Municipal de Passos-MG

## Descrição

Sistema de CAD (Central de Atendimento e Despacho) desenvolvido especialmente para a Guarda Civil Municipal de Passos-MG, com interface moderna inspirada no SINESP Cidadão.

## Tecnologias Utilizadas

### Frontend
- **HTML5**: Estrutura semântica e acessível
- **CSS3**: Design responsivo e moderno com gradientes e animações
- **JavaScript ES6+**: Funcionalidades interativas e comunicação com API

### Backend
- **Node.js**: Servidor de aplicação
- **Express.js**: Framework web para APIs REST
- **MySQL**: Banco de dados relacional
- **JWT**: Autenticação e autorização
- **bcryptjs**: Criptografia de senhas

### Banco de Dados
- **MySQL 8.0**: Sistema de gerenciamento de banco de dados

## Funcionalidades

### 🔐 Autenticação e Autorização
- Sistema de login seguro com JWT
- Diferenciação entre usuário comum e administrador
- Usuário inicial: **HYAN** / **4926** (administrador)

### 📊 Dashboard
- Visão geral do sistema com estatísticas
- Cards informativos com contadores
- Lista de ocorrências recentes
- Interface limpa e intuitiva

### 🚨 Módulo de Ocorrências
- Cadastro completo de ocorrências
- Filtros avançados (data, tipo, bairro, viatura)
- Associação com viaturas e equipes
- Exportação de relatórios em CSV
- Campos: data/hora automática, tipo, local, viatura, equipe, detalhes

### 🚗 Módulo de Viaturas
- Cadastro e gerenciamento de viaturas
- Controle de situação (Disponível, Em Serviço, Manutenção, Indisponível)
- Campos: prefixo, placa, modelo, situação

### 👥 Módulo de Equipes
- Cadastro de equipes operacionais
- Suporte para até 3 agentes por equipe
- Associação com ocorrências

### 👤 Módulo de Usuários (Apenas Administradores)
- Cadastro e gerenciamento de usuários
- Controle de níveis de acesso
- Criptografia de senhas

### ⚙️ Configurações (Apenas Administradores)
- Gerenciamento de tipos de ocorrência
- Configurações gerais do sistema
- Personalização da instituição

## Estrutura do Projeto

```
cad-sinesp-gcmp/
├── frontend/
│   ├── index.html
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   ├── config.js
│   │   ├── auth.js
│   │   ├── api.js
│   │   ├── utils.js
│   │   ├── app.js
│   │   └── modules/
│   │       ├── dashboard.js
│   │       ├── ocorrencias.js
│   │       ├── viaturas.js
│   │       ├── equipes.js
│   │       ├── usuarios.js
│   │       └── configuracoes.js
│   └── images/
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env
│   ├── config/
│   │   └── database.js
│   ├── middleware/
│   │   └── auth.js
│   └── routes/
│       ├── auth.js
│       ├── usuarios.js
│       ├── viaturas.js
│       ├── equipes.js
│       ├── tipos_ocorrencia.js
│       └── ocorrencias.js
└── database/
    ├── create_tables.sql
    ├── populate_tables.sql
    └── database_schema.md
```

## Instalação e Configuração

### Pré-requisitos
- Node.js 18+ 
- MySQL 8.0+
- Navegador web moderno

### 1. Configuração do Banco de Dados

```bash
# Instalar MySQL
sudo apt update
sudo apt install mysql-server

# Iniciar serviço
sudo systemctl start mysql
sudo systemctl enable mysql

# Criar banco e usuário
sudo mysql -e "CREATE DATABASE cad_gcmp;"
sudo mysql -e "CREATE USER 'cad_user'@'localhost' IDENTIFIED BY 'cad_password';"
sudo mysql -e "GRANT ALL PRIVILEGES ON cad_gcmp.* TO 'cad_user'@'localhost';"
sudo mysql -e "FLUSH PRIVILEGES;"

# Executar scripts SQL
mysql -u cad_user -pcad_password cad_gcmp < database/create_tables.sql
mysql -u cad_user -pcad_password cad_gcmp < database/populate_tables.sql
```

### 2. Configuração do Backend

```bash
# Navegar para o diretório do backend
cd backend

# Instalar dependências
npm install

# Configurar variáveis de ambiente (.env)
DB_HOST=localhost
DB_USER=cad_user
DB_PASSWORD=cad_password
DB_NAME=cad_gcmp
JWT_SECRET=gcmp_secret_key_2024

# Iniciar servidor
npm start
```

### 3. Configuração do Frontend

```bash
# Navegar para o diretório do frontend
cd frontend

# Iniciar servidor HTTP (Python)
python3 -m http.server 8080

# Ou usar qualquer servidor web de sua preferência
```

### 4. Acesso ao Sistema

- **URL**: http://localhost:8080
- **Usuário**: HYAN
- **Senha**: 4926

## Estrutura do Banco de Dados

### Tabelas Principais

#### usuarios
- `id` (INT, PRIMARY KEY, AUTO_INCREMENT)
- `nome` (VARCHAR(255), NOT NULL)
- `login` (VARCHAR(50), NOT NULL, UNIQUE)
- `senha` (VARCHAR(255), NOT NULL)
- `nivel_acesso` (ENUM('comum', 'administrador'))

#### viaturas
- `id` (INT, PRIMARY KEY, AUTO_INCREMENT)
- `prefixo` (VARCHAR(50), NOT NULL, UNIQUE)
- `placa` (VARCHAR(10), NOT NULL, UNIQUE)
- `modelo` (VARCHAR(100), NOT NULL)
- `situacao` (VARCHAR(100))

#### tipos_ocorrencia
- `id` (INT, PRIMARY KEY, AUTO_INCREMENT)
- `descricao` (VARCHAR(255), NOT NULL, UNIQUE)

#### equipes
- `id` (INT, PRIMARY KEY, AUTO_INCREMENT)
- `nome_agente1` (VARCHAR(255), NOT NULL)
- `nome_agente2` (VARCHAR(255))
- `nome_agente3` (VARCHAR(255))

#### ocorrencias
- `id` (INT, PRIMARY KEY, AUTO_INCREMENT)
- `data_hora` (DATETIME, DEFAULT CURRENT_TIMESTAMP)
- `tipo_ocorrencia_id` (INT, FOREIGN KEY)
- `local_endereco` (VARCHAR(255), NOT NULL)
- `local_bairro` (VARCHAR(100), NOT NULL)
- `local_cidade` (VARCHAR(100), NOT NULL)
- `viatura_id` (INT, FOREIGN KEY)
- `equipe_id` (INT, FOREIGN KEY)
- `detalhes` (TEXT)

## API Endpoints

### Autenticação
- `POST /api/auth/login` - Login do usuário

### Usuários
- `GET /api/usuarios` - Listar usuários (admin)
- `POST /api/usuarios` - Criar usuário (admin)
- `PUT /api/usuarios/:id` - Atualizar usuário (admin)
- `DELETE /api/usuarios/:id` - Excluir usuário (admin)

### Viaturas
- `GET /api/viaturas` - Listar viaturas
- `POST /api/viaturas` - Criar viatura
- `PUT /api/viaturas/:id` - Atualizar viatura
- `DELETE /api/viaturas/:id` - Excluir viatura

### Equipes
- `GET /api/equipes` - Listar equipes
- `POST /api/equipes` - Criar equipe
- `PUT /api/equipes/:id` - Atualizar equipe
- `DELETE /api/equipes/:id` - Excluir equipe

### Tipos de Ocorrência
- `GET /api/tipos-ocorrencia` - Listar tipos
- `POST /api/tipos-ocorrencia` - Criar tipo (admin)
- `PUT /api/tipos-ocorrencia/:id` - Atualizar tipo (admin)
- `DELETE /api/tipos-ocorrencia/:id` - Excluir tipo (admin)

### Ocorrências
- `GET /api/ocorrencias` - Listar ocorrências (com filtros)
- `POST /api/ocorrencias` - Criar ocorrência
- `PUT /api/ocorrencias/:id` - Atualizar ocorrência
- `DELETE /api/ocorrencias/:id` - Excluir ocorrência

## Características do Design

### Interface Moderna
- Design inspirado no SINESP Cidadão
- Gradientes modernos e cores harmoniosas
- Ícones Font Awesome para melhor UX
- Animações suaves e transições

### Responsividade
- Layout adaptável para desktop, tablet e mobile
- Menu lateral retrátil em dispositivos móveis
- Tabelas com scroll horizontal quando necessário
- Formulários otimizados para touch

### Acessibilidade
- Estrutura semântica HTML5
- Contraste adequado de cores
- Navegação por teclado
- Labels descritivos nos formulários

## Segurança

### Autenticação
- Tokens JWT com expiração de 8 horas
- Senhas criptografadas com bcrypt
- Middleware de autenticação em todas as rotas protegidas

### Autorização
- Controle de acesso baseado em níveis
- Rotas administrativas protegidas
- Validação de permissões no frontend e backend

### Validação
- Validação de dados no frontend e backend
- Sanitização de entradas
- Prevenção contra SQL Injection

## Funcionalidades Avançadas

### Filtros e Relatórios
- Filtros avançados por data, tipo, local e viatura
- Exportação de dados em formato CSV
- Relatórios personalizáveis

### Gestão de Estados
- Controle de situação das viaturas
- Status das ocorrências
- Histórico de alterações

### Interface Intuitiva
- Dashboard com estatísticas em tempo real
- Modais para formulários
- Mensagens de feedback para o usuário
- Loading states durante operações

## Suporte e Manutenção

### Logs
- Logs de erro no console do servidor
- Tratamento de exceções
- Monitoramento de performance

### Backup
- Scripts SQL para backup do banco
- Estrutura de dados documentada
- Procedimentos de recuperação

## Licença

Este sistema foi desenvolvido especificamente para a Guarda Civil Municipal de Passos-MG.

## Desenvolvedor

Sistema desenvolvido seguindo as melhores práticas de desenvolvimento web moderno, com foco em usabilidade, segurança e performance.

---

**Versão**: 1.0.0  
**Data**: Agosto 2025

