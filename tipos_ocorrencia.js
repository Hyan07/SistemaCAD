const express = require('express');
const { createConnection } = require('../config/database');
const { authenticateToken, requireAdmin } = require('../middleware/auth');
const router = express.Router();

// Listar tipos de ocorrência
router.get('/', authenticateToken, async (req, res) => {
    try {
        const connection = await createConnection();
        const [rows] = await connection.execute(
            'SELECT * FROM tipos_ocorrencia ORDER BY descricao'
        );
        await connection.end();
        res.json(rows);
    } catch (error) {
        console.error('Erro ao listar tipos de ocorrência:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

// Criar tipo de ocorrência (apenas admin)
router.post('/', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const { descricao } = req.body;
        
        if (!descricao) {
            return res.status(400).json({ error: 'Descrição é obrigatória' });
        }

        const connection = await createConnection();
        const [result] = await connection.execute(
            'INSERT INTO tipos_ocorrencia (descricao) VALUES (?)',
            [descricao]
        );
        await connection.end();

        res.status(201).json({ 
            id: result.insertId, 
            message: 'Tipo de ocorrência criado com sucesso' 
        });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ error: 'Tipo de ocorrência já existe' });
        }
        console.error('Erro ao criar tipo de ocorrência:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

// Atualizar tipo de ocorrência (apenas admin)
router.put('/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const { id } = req.params;
        const { descricao } = req.body;
        
        if (!descricao) {
            return res.status(400).json({ error: 'Descrição é obrigatória' });
        }

        const connection = await createConnection();
        await connection.execute(
            'UPDATE tipos_ocorrencia SET descricao = ? WHERE id = ?',
            [descricao, id]
        );
        await connection.end();

        res.json({ message: 'Tipo de ocorrência atualizado com sucesso' });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ error: 'Tipo de ocorrência já existe' });
        }
        console.error('Erro ao atualizar tipo de ocorrência:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

// Deletar tipo de ocorrência (apenas admin)
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const { id } = req.params;
        
        const connection = await createConnection();
        await connection.execute('DELETE FROM tipos_ocorrencia WHERE id = ?', [id]);
        await connection.end();

        res.json({ message: 'Tipo de ocorrência deletado com sucesso' });
    } catch (error) {
        console.error('Erro ao deletar tipo de ocorrência:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

module.exports = router;

