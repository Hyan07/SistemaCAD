const express = require('express');
const bcrypt = require('bcryptjs');
const { createConnection } = require('../config/database');
const { authenticateToken, requireAdmin } = require('../middleware/auth');
const router = express.Router();

// Listar usuários (apenas admin)
router.get('/', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const connection = await createConnection();
        const [rows] = await connection.execute(
            'SELECT id, nome, login, nivel_acesso FROM usuarios ORDER BY nome'
        );
        await connection.end();
        res.json(rows);
    } catch (error) {
        console.error('Erro ao listar usuários:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

// Criar usuário (apenas admin)
router.post('/', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const { nome, login, senha, nivel_acesso } = req.body;
        
        if (!nome || !login || !senha) {
            return res.status(400).json({ error: 'Nome, login e senha são obrigatórios' });
        }

        const hashedPassword = await bcrypt.hash(senha, 10);
        
        const connection = await createConnection();
        const [result] = await connection.execute(
            'INSERT INTO usuarios (nome, login, senha, nivel_acesso) VALUES (?, ?, ?, ?)',
            [nome, login, hashedPassword, nivel_acesso || 'comum']
        );
        await connection.end();

        res.status(201).json({ 
            id: result.insertId, 
            message: 'Usuário criado com sucesso' 
        });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ error: 'Login já existe' });
        }
        console.error('Erro ao criar usuário:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

// Atualizar usuário (apenas admin)
router.put('/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const { id } = req.params;
        const { nome, login, senha, nivel_acesso } = req.body;
        
        if (!nome || !login) {
            return res.status(400).json({ error: 'Nome e login são obrigatórios' });
        }

        let query = 'UPDATE usuarios SET nome = ?, login = ?, nivel_acesso = ? WHERE id = ?';
        let params = [nome, login, nivel_acesso || 'comum', id];

        if (senha) {
            const hashedPassword = await bcrypt.hash(senha, 10);
            query = 'UPDATE usuarios SET nome = ?, login = ?, senha = ?, nivel_acesso = ? WHERE id = ?';
            params = [nome, login, hashedPassword, nivel_acesso || 'comum', id];
        }

        const connection = await createConnection();
        await connection.execute(query, params);
        await connection.end();

        res.json({ message: 'Usuário atualizado com sucesso' });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ error: 'Login já existe' });
        }
        console.error('Erro ao atualizar usuário:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

// Deletar usuário (apenas admin)
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const { id } = req.params;
        
        const connection = await createConnection();
        await connection.execute('DELETE FROM usuarios WHERE id = ?', [id]);
        await connection.end();

        res.json({ message: 'Usuário deletado com sucesso' });
    } catch (error) {
        console.error('Erro ao deletar usuário:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

module.exports = router;

