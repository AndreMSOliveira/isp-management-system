const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');

const {
  listarClientes,
  criarCliente,
  atualizarCliente,
  excluirCliente
} = require('../controllers/clienteController');

router.use(authMiddleware);

router.get('/clientes', listarClientes);
router.post('/clientes', criarCliente);
router.put('/clientes/:id', atualizarCliente);
router.delete('/clientes/:id', excluirCliente);

module.exports = router;