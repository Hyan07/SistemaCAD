# Manual do Usuário - Sistema CAD GCMP

## Introdução

O Sistema CAD (Central de Atendimento e Despacho) da Guarda Civil Municipal de Passos é uma ferramenta moderna para gerenciamento de ocorrências, viaturas, equipes e usuários. Este manual irá guiá-lo através de todas as funcionalidades do sistema.

## Acesso ao Sistema

### Login
1. Acesse o sistema através do navegador web
2. Digite seu **usuário** e **senha**
3. Clique em **Entrar**

**Usuário Inicial:**
- Usuário: `HYAN`
- Senha: `4926`
- Nível: Administrador

### Logout
- Clique no botão **Sair** no canto superior direito da tela

## Navegação

### Menu Principal
O sistema possui um menu lateral com as seguintes opções:

- **Dashboard**: Visão geral do sistema
- **Ocorrências**: Gerenciamento de ocorrências
- **Viaturas**: Cadastro e controle de viaturas
- **Equipes**: Gerenciamento de equipes
- **Usuários**: Cadastro de usuários (apenas administradores)
- **Configurações**: Configurações do sistema (apenas administradores)

### Responsividade
- Em dispositivos móveis, o menu lateral pode ser acessado através do ícone de menu
- Todas as telas são otimizadas para diferentes tamanhos de dispositivos

## Módulos do Sistema

### 1. Dashboard

O Dashboard é a tela inicial que apresenta:

#### Estatísticas Gerais
- **Ocorrências**: Total de ocorrências cadastradas
- **Viaturas**: Total de viaturas disponíveis
- **Equipes**: Total de equipes cadastradas
- **Usuários**: Total de usuários (visível apenas para administradores)

#### Ocorrências Recentes
- Lista das últimas ocorrências registradas
- Informações básicas: data/hora, tipo, local, viatura e status

### 2. Módulo de Ocorrências

#### Visualização de Ocorrências
- Lista completa de todas as ocorrências
- Informações exibidas: ID, data/hora, tipo, local, viatura, equipe

#### Filtros Disponíveis
- **Data Início**: Filtrar ocorrências a partir de uma data
- **Data Fim**: Filtrar ocorrências até uma data
- **Tipo de Ocorrência**: Filtrar por tipo específico
- **Bairro**: Buscar por bairro específico
- **Viatura**: Filtrar por viatura específica

#### Ações Disponíveis
- **Filtrar**: Aplicar filtros selecionados
- **Limpar**: Remover todos os filtros
- **Exportar**: Baixar dados em formato CSV
- **Nova Ocorrência**: Cadastrar nova ocorrência

#### Cadastro de Ocorrência
1. Clique em **Nova Ocorrência**
2. Preencha os campos obrigatórios:
   - **Tipo de Ocorrência**: Selecione da lista
   - **Endereço**: Local específico da ocorrência
   - **Bairro**: Bairro onde ocorreu
   - **Cidade**: Cidade (padrão: Passos)
3. Campos opcionais:
   - **Viatura**: Viatura acionada
   - **Equipe**: Equipe responsável
   - **Detalhes**: Informações adicionais
4. Clique em **Salvar**

#### Edição de Ocorrência
1. Clique no ícone de **editar** na linha da ocorrência
2. Modifique os campos necessários
3. Clique em **Salvar**

#### Exclusão de Ocorrência
1. Clique no ícone de **excluir** na linha da ocorrência
2. Confirme a exclusão

### 3. Módulo de Viaturas

#### Visualização de Viaturas
- Lista de todas as viaturas cadastradas
- Informações: ID, prefixo, placa, modelo, situação

#### Cadastro de Viatura
1. Clique em **Nova Viatura**
2. Preencha os campos obrigatórios:
   - **Prefixo**: Identificação da viatura (ex: GCMP-01)
   - **Placa**: Placa do veículo
   - **Modelo**: Modelo do veículo
3. Selecione a **Situação**:
   - Disponível
   - Em Serviço
   - Manutenção
   - Indisponível
4. Clique em **Salvar**

#### Edição e Exclusão
- Utilize os ícones de editar e excluir na coluna **Ações**

### 4. Módulo de Equipes

#### Visualização de Equipes
- Lista de todas as equipes cadastradas
- Informações: ID, Agente 1, Agente 2, Agente 3

#### Cadastro de Equipe
1. Clique em **Nova Equipe**
2. Preencha os campos:
   - **Agente 1**: Nome do primeiro agente (obrigatório)
   - **Agente 2**: Nome do segundo agente (opcional)
   - **Agente 3**: Nome do terceiro agente (opcional)
3. Clique em **Salvar**

### 5. Módulo de Usuários (Apenas Administradores)

#### Visualização de Usuários
- Lista de todos os usuários do sistema
- Informações: ID, nome, login, nível de acesso

#### Cadastro de Usuário
1. Clique em **Novo Usuário**
2. Preencha os campos:
   - **Nome**: Nome completo do usuário
   - **Login**: Nome de usuário para acesso
   - **Senha**: Senha de acesso
   - **Nível de Acesso**: Comum ou Administrador
3. Clique em **Salvar**

#### Edição de Usuário
1. Clique no ícone de **editar**
2. Modifique os campos necessários
3. Para alterar a senha, digite uma nova senha
4. Para manter a senha atual, deixe o campo em branco

#### Exclusão de Usuário
- Não é possível excluir o próprio usuário
- Clique no ícone de excluir para outros usuários

### 6. Configurações (Apenas Administradores)

#### Tipos de Ocorrência
- Gerenciamento dos tipos de ocorrência disponíveis
- Tipos padrão: Acidente de Trânsito, Furto, Roubo, etc.

#### Cadastro de Novo Tipo
1. Clique em **Novo Tipo**
2. Digite a **Descrição** do tipo
3. Clique em **Salvar**

#### Configurações Gerais
- **Nome da Instituição**: Personalizar nome da instituição
- **Sigla**: Personalizar sigla exibida no sistema

## Funcionalidades Especiais

### Exportação de Dados
- Disponível no módulo de ocorrências
- Gera arquivo CSV com todas as ocorrências filtradas
- Inclui todas as informações relevantes

### Filtros Avançados
- Combine múltiplos filtros para busca específica
- Filtros por data permitem relatórios periódicos
- Busca por bairro facilita análise territorial

### Responsividade
- Sistema otimizado para uso em computadores, tablets e smartphones
- Interface se adapta automaticamente ao tamanho da tela

## Dicas de Uso

### Boas Práticas
1. **Logout**: Sempre faça logout ao terminar de usar o sistema
2. **Dados Completos**: Preencha o máximo de informações possível nas ocorrências
3. **Filtros**: Use filtros para encontrar informações específicas rapidamente
4. **Backup**: Administradores devem fazer backup regular dos dados

### Solução de Problemas
1. **Erro de Login**: Verifique usuário e senha
2. **Página não Carrega**: Verifique conexão com internet
3. **Dados não Salvam**: Verifique se todos os campos obrigatórios estão preenchidos

### Atalhos de Teclado
- **ESC**: Fechar modais
- **Enter**: Confirmar ações em formulários

## Segurança

### Senhas
- Use senhas seguras com pelo menos 6 caracteres
- Não compartilhe suas credenciais
- Troque a senha periodicamente

### Níveis de Acesso
- **Usuário Comum**: Acesso a ocorrências, viaturas e equipes
- **Administrador**: Acesso completo incluindo usuários e configurações

### Sessão
- Sessões expiram automaticamente após 8 horas
- Sistema faz logout automático por segurança

## Suporte

Para suporte técnico ou dúvidas sobre o sistema:
1. Consulte este manual
2. Entre em contato com o administrador do sistema
3. Verifique se há atualizações disponíveis

---

**Sistema CAD - Guarda Civil Municipal de Passos**  
**Versão 1.0.0 - Agosto 2025**

