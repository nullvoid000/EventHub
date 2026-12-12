
const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// Cadastrar categoria
router.post('/', async (req, res) => {
    try {
        const { nome, descricao } = req.body;

        const resultado = await pool.query(
            'INSERT INTO categorias (nome, descricao) VALUES ($1, $2) RETURNING *',
            [nome, descricao]
        );

        res.status(201).json(resultado.rows[0]);
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao cadastrar categoria.' });
    }
});

// Listar categorias
router.get('/', async (req, res) => {
    try {
        const resultado = await pool.query(
            'SELECT * FROM categorias ORDER BY id'
        );

        res.json(resultado.rows);
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao listar categorias.' });
    }
});

// Atualizar categoria
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { nome, descricao } = req.body;

        const resultado = await pool.query(
            'UPDATE categorias SET nome = $1, descricao = $2 WHERE id = $3 RETURNING *',
            [nome, descricao, id]
        );

        if (resultado.rows.length === 0) {
            return res.status(404).json({ erro: 'Categoria não encontrada.' });
        }

        res.json(resultado.rows[0]);
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao atualizar categoria.' });
    }
});

// Excluir categoria
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const resultado = await pool.query(
            'DELETE FROM categorias WHERE id = $1 RETURNING *',
            [id]
        );

        if (resultado.rows.length === 0) {
            return res.status(404).json({ erro: 'Categoria não encontrada.' });
        }

        res.json({ mensagem: 'Categoria excluída com sucesso.' });
    } catch (erro) {
        res.status(500).json({
            erro: 'Erro ao excluir categoria. Verifique se existem eventos vinculados.'
        });
    }
});

module.exports = router;
