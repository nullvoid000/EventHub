
const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// Cadastrar evento
router.post('/', async (req, res) => {
    try {
        const { titulo, descricao, data, horario, local, vagas, categoria_id } = req.body;

        const resultado = await pool.query(
            `INSERT INTO eventos (titulo, descricao, data, horario, local, vagas, categoria_id)
             VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
            [titulo, descricao, data, horario, local, vagas, categoria_id]
        );

        res.status(201).json(resultado.rows[0]);
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao cadastrar evento.' });
    }
});

// Listar eventos
router.get('/', async (req, res) => {
    try {
        const resultado = await pool.query(
            `SELECT eventos.*, categorias.nome AS categoria_nome
             FROM eventos
             LEFT JOIN categorias ON eventos.categoria_id = categorias.id
             ORDER BY eventos.id`
        );

        res.json(resultado.rows);
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao listar eventos.' });
    }
});

// Atualizar evento
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { titulo, descricao, data, horario, local, vagas, categoria_id } = req.body;

        const resultado = await pool.query(
            `UPDATE eventos
             SET titulo = $1, descricao = $2, data = $3, horario = $4,
                 local = $5, vagas = $6, categoria_id = $7
             WHERE id = $8 RETURNING *`,
            [titulo, descricao, data, horario, local, vagas, categoria_id, id]
        );

        if (resultado.rows.length === 0) {
            return res.status(404).json({ erro: 'Evento não encontrado.' });
        }

        res.json(resultado.rows[0]);
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao atualizar evento.' });
    }
});

// Excluir evento
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const resultado = await pool.query(
            'DELETE FROM eventos WHERE id = $1 RETURNING *',
            [id]
        );

        if (resultado.rows.length === 0) {
            return res.status(404).json({ erro: 'Evento não encontrado.' });
        }

        res.json({ mensagem: 'Evento excluído com sucesso.' });
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao excluir evento.' });
    }
});

module.exports = router;
