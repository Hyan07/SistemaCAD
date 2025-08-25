const express = require('express');
const { createConnection } = require('../config/database');
const { authenticateToken } = require('../middleware/auth');
const router = express.Router();

// Listar viaturas
router.get('/', authenticateToken, async (req, res) => {
    try {
        const connection = await createConnection();
        const [rows] = await connection.execute(
            'SELECT * FROM viaturas ORDER BY prefixo'
        );
        await connection.end();
        res.json(rows);
    } catch (error) {
        console.error('Erro ao listar viaturas:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

// Criar viatura
router.post('/', authenticateToken, async (req, res) => {
    try {
        const { 
            prefixo, 
            placa, 
            modelo, 
            situacao, 
            agente1_nome, 
            agente1_matricula,
            agente2_nome, 
            agente2_matricula,
            agente3_nome, 
            agente3_matricula
        } = req.body;
        
        if (!prefixo || !placa || !modelo) {
            return res.status(400).json({ error: 'Prefixo, placa e modelo são obrigatórios' });
        }

        const connection = await createConnection();
        const [result] = await connection.execute(
            `INSERT INTO viaturas (
                prefixo, placa, modelo, situacao, 
                agente1_nome, agente1_matricula,
                agente2_nome, agente2_matricula,
                agente3_nome, agente3_matricula
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                prefixo, placa, modelo, situacao || 'Disponível',
                agente1_nome || null, agente1_matricula || null,
                agente2_nome || null, agente2_matricula || null,
                agente3_nome || null, agente3_matricula || null
            ]
        );
        await connection.end();

        res.status(201).json({ 
            id: result.insertId, 
            message: 'Viatura criada com sucesso' 
        });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ error: 'Prefixo ou placa já existe' });
        }
        console.error('Erro ao criar viatura:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

// Atualizar viatura
router.put('/:id', authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;
        const { 
            prefixo, 
            placa, 
            modelo, 
            situacao, 
            agente1_nome, 
            agente1_matricula,
            agente2_nome, 
            agente2_matricula,
            agente3_nome, 
            agente3_matricula
        } = req.body;
        
        if (!prefixo || !placa || !modelo) {
            return res.status(400).json({ error: 'Prefixo, placa e modelo são obrigatórios' });
        }

        const connection = await createConnection();
        await connection.execute(
            `UPDATE viaturas SET 
                prefixo = ?, placa = ?, modelo = ?, situacao = ?, 
                agente1_nome = ?, agente1_matricula = ?,
                agente2_nome = ?, agente2_matricula = ?,
                agente3_nome = ?, agente3_matricula = ?
            WHERE id = ?`,
            [
                prefixo, placa, modelo, situacao,
                agente1_nome || null, agente1_matricula || null,
                agente2_nome || null, agente2_matricula || null,
                agente3_nome || null, agente3_matricula || null,
                id
            ]
        );
        await connection.end();

        res.json({ message: 'Viatura atualizada com sucesso' });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ error: 'Prefixo ou placa já existe' });
        }
        console.error('Erro ao atualizar viatura:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

// Deletar viatura
router.delete('/:id', authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;
        
        const connection = await createConnection();
        await connection.execute('DELETE FROM viaturas WHERE id = ?', [id]);
        await connection.end();

        res.json({ message: 'Viatura deletada com sucesso' });
    } catch (error) {
        console.error('Erro ao deletar viatura:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

module.exports = router;

