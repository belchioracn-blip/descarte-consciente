require('dotenv').config();

const express = require('express');
const path = require('path');
const pontosRoutes = require('./routes/pontos');
const sugestoesRoutes = require('./routes/sugestoes');
const { iniciarBanco } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/pontos', pontosRoutes);
app.use('/api/sugestoes', sugestoesRoutes);

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});

// O site abre mesmo se o banco estiver fora do ar; só o formulário falha
iniciarBanco().catch((erro) => {
    console.error('Erro ao conectar ao banco:', erro.message);
});