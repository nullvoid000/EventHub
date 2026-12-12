
const express = require('express');
const cors = require('cors');
const pool = require('./config/db');
const categoriaRoutes = require('./routes/categoriaRoutes');
const eventoRoutes = require('./routes/eventoRoutes');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use('/api/categorias', categoriaRoutes);
app.use('/api/eventos', eventoRoutes);

app.get('/', (req, res) => {
    res.send('API do EventHub funcionando!');
});

app.get('/teste-banco', async (req, res) => {
    try {
        const resultado = await pool.query('SELECT NOW()');
        res.json({
            mensagem: 'Conexão com PostgreSQL funcionando!',
            horario: resultado.rows[0].now
        });
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: 'Erro ao conectar ao banco de dados.' });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});