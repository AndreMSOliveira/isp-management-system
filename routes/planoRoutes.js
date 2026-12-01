
const express = require('express');
const router = express.Router();

const planoController = require('../controllers/planoController');
const authMiddleware = require('../middlewares/authMiddleware');

// Rotas protegidas pelo JWT
router.get('/planos', authMiddleware, planoController.listar);

router.get('/planos/:id', authMiddleware, planoController.buscarPorId);

router.post('/planos', authMiddleware, planoController.cadastrar);

router.put('/planos/:id', authMiddleware, planoController.atualizar);

router.delete('/planos/:id', authMiddleware, planoController.excluir);

module.exports = router;
