-- Atualizar estrutura para integrar equipes com viaturas
-- Adicionar campos de agentes diretamente na tabela viaturas

ALTER TABLE viaturas ADD COLUMN agente1_nome VARCHAR(255);
ALTER TABLE viaturas ADD COLUMN agente1_matricula VARCHAR(50);
ALTER TABLE viaturas ADD COLUMN agente2_nome VARCHAR(255);
ALTER TABLE viaturas ADD COLUMN agente2_matricula VARCHAR(50);
ALTER TABLE viaturas ADD COLUMN agente3_nome VARCHAR(255);
ALTER TABLE viaturas ADD COLUMN agente3_matricula VARCHAR(50);

-- Atualizar tabela ocorrencias para referenciar viatura diretamente
-- (a equipe será obtida através da viatura)
ALTER TABLE ocorrencias DROP FOREIGN KEY ocorrencias_ibfk_3;
ALTER TABLE ocorrencias DROP COLUMN equipe_id;

-- Remover tabela equipes (não será mais necessária)
DROP TABLE IF EXISTS equipes;

