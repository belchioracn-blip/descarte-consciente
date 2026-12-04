const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();

router.get('/', (req, res) => {
    const caminho = path.join(__dirname, '..', 'data', 'pontos.json');

    fs.readFile(caminho, 'utf8', (erro, conteudo) => {
        if (erro) {
            return res.status(500).json({ erro: 'Não foi possível ler os pontos de coleta.' });
        }
        res.json(JSON.parse(conteudo));
    });
});

module.exports = router;