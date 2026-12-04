const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();
const caminho = path.join(__dirname, '..', 'data', 'sugestoes.json');

// Limpa o texto e limita o tamanho
function limpar(texto, max) {
    return String(texto || '').trim().slice(0, max);
}

router.post('/', (req, res) => {
    const nome = limpar(req.body.nome, 100) || 'Anônimo';
    const local = limpar(req.body.local, 150);
    const endereco = limpar(req.body.endereco, 200);
    const tipos = limpar(req.body.tipos, 200);

    if (!local || !endereco) {
        return res.status(400).json({ erro: 'Informe o nome do local e o endereço.' });
    }

    fs.readFile(caminho, 'utf8', (erroLeitura, conteudo) => {
        let lista = [];

        if (!erroLeitura) {
            try {
                lista = JSON.parse(conteudo || '[]');
            } catch (e) {
                return res.status(500).json({ erro: 'Arquivo de sugestões inválido.' });
            }
        }

        lista.push({
            id: Date.now(),
            nome,
            local,
            endereco,
            tipos,
            data: new Date().toISOString()
        });

        fs.writeFile(caminho, JSON.stringify(lista, null, 2), (erroEscrita) => {
            if (erroEscrita) {
                return res.status(500).json({ erro: 'Não foi possível salvar a sugestão.' });
            }
            res.status(201).json({ mensagem: 'Sugestão recebida!' });
        });
    });
});

module.exports = router;