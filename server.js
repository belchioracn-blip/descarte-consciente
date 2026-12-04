const express = require('express');
const path = require('path');
const pontosRoutes = require('./routes/pontos');
const sugestoesRoutes = require('./routes/sugestoes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/pontos', pontosRoutes);
app.use('/api/sugestoes', sugestoesRoutes);

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});