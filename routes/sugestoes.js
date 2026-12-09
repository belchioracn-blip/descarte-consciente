const express = require('express');
const { pool } = require('../db');

const router = express.Router();

// Limpa o texto e limita o tamanho
function limpar(texto, max) {
    return String(texto || '').trim().slice(0, max);
}

router.post('/', async (req, res) => {
    const nome = limpar(req.body.nome, 100) || 'Anônimo';
    const local = limpar(req.body.local, 150);
    const endereco = limpar(req.body.endereco, 200);
    const tipos = limpar(req.body.tipos, 200);

    if (!local || !endereco) {
        return res.status(400).json({ erro: 'Informe o nome do local e o endereço.' });
    }

    try {
        await pool.query(
            'INSERT INTO sugestoes (nome, nome_local, endereco, tipos) VALUES ($1, $2, $3, $4)',
            [nome, local, endereco, tipos]
        );
        res.status(201).json({ mensagem: 'Sugestão recebida!' });
    } catch (erro) {
        console.error('Erro ao salvar sugestão:', erro);
        res.status(500).json({ erro: 'Não foi possível salvar a sugestão.' });
    }
});

module.exports = router;