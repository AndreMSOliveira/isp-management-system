
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');

const clienteRoutes = require('./routes/clienteRoutes');
const loginRoutes = require('./routes/loginRoutes');
const planoRoutes = require('./routes/planoRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Tela inicial de login
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'Frontend', 'login.html'));
});

// Arquivos do Frontend
app.use(express.static(path.join(__dirname, 'Frontend')));

// Rotas da API
app.use(loginRoutes);
app.use(planoRoutes);
app.use(clienteRoutes);


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
