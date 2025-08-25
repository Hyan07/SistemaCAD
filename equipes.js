const express = require('express');
const { createConnection } = require('../config/database');
const { authenticateToken } = require('../middleware/auth');
const router = express.Router();

// Listar equipes
router.get('/', authenticateToken, async (req, res) => {
    try {
        const connection = await createConnection();
        const [rows] = await connection.execute(
            'SELECT * FROM equipes ORDER BY nome_agente1'
        );
        await connection.end();
        res.json(rows);
    } catch (error) {
        console.error('Erro ao listar equipes:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

// Criar equipe
router.post('/', authenticateToken, async (req, res) => {
    try {
        const { nome_agente1, nome_agente2, nome_agente3 } = req.body;
        
        if (!nome_agente1) {
            return res.status(400).json({ error: 'Nome do agente 1 é obrigatório' });
        }

        const connection = await createConnection();
        const [result] = await connection.execute(
            'INSERT INTO equipes (nome_agente1, nome_agente2, nome_agente3) VALUES (?, ?, ?)',
            [nome_agente1, nome_agente2 || null, nome_agente3 || null]
        );
        await connection.end();

        res.status(201).json({ 
            id: result.insertId, 
            message: 'Equipe criada com sucesso' 
        });
    } catch (error) {
        console.error('Erro ao criar equipe:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

// Atualizar equipe
router.put('/:id', authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;
        const { nome_agente1, nome_agente2, nome_agente3 } = req.body;
        
        if (!nome_agente1) {
            return res.status(400).json({ error: 'Nome do agente 1 é obrigatório' });
        }

        const connection = await createConnection();
        await connection.execute(
            'UPDATE equipes SET nome_agente1 = ?, nome_agente2 = ?, nome_agente3 = ? WHERE id = ?',
            [nome_agente1, nome_agente2 || null, nome_agente3 || null, id]
        );
        await connection.end();

        res.json({ message: 'Equipe atualizada com sucesso' });
    } catch (error) {
        console.error('Erro ao atualizar equipe:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

// Deletar equipe
router.delete('/:id', authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;
        
        const connection = await createConnection();
        await connection.execute('DELETE FROM equipes WHERE id = ?', [id]);
        await connection.end();

        res.json({ message: 'Equipe deletada com sucesso' });
    } catch (error) {
        console.error('Erro ao deletar equipe:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

module.exports = router;

