const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const usuariosRoutes = require('./routes/usuarios');
const viaturasRoutes = require('./routes/viaturas');
const tiposOcorrenciaRoutes = require('./routes/tipos_ocorrencia');
const ocorrenciasRoutes = require('./routes/ocorrencias');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Rotas
app.use('/api/auth', authRoutes);
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/viaturas', viaturasRoutes);
app.use('/api/tipos-ocorrencia', tiposOcorrenciaRoutes);
app.use('/api/ocorrencias', ocorrenciasRoutes);

// Rota de teste
app.get('/api/health', (req, res) => {
    res.json({ message: 'API CAD GCMP funcionando!', timestamp: new Date().toISOString() });
});

// Middleware de erro
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Algo deu errado!' });
});

// Iniciar servidor
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});

module.exports = app;

