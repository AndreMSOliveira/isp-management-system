const db = require('../config/db');

const listarClientes = async (req, res) => {
  try {
    const [clientes] = await db.query('SELECT * FROM clientes');
    res.json(clientes);
  } catch (err) {
    res.status(500).json(err);
  }
};

const criarCliente = async (req, res) => {
  const { nome, cpf, telefone, endereco, status } = req.body;

  try {
    const [result] = await db.query(
      `INSERT INTO clientes (nome, cpf, telefone, endereco, status)
       VALUES (?, ?, ?, ?, ?)`,
      [nome, cpf, telefone, endereco, status]
    );

    res.status(201).json({
      mensagem: 'Cliente cadastrado com sucesso!',
      id: result.insertId
    });
  } catch (err) {
    res.status(500).json(err);
  }
};

const atualizarCliente = async (req, res) => {
  const { id } = req.params;
  const { nome, cpf, telefone, endereco, status } = req.body;

  try {
    await db.query(
      `UPDATE clientes
       SET nome = ?, cpf = ?, telefone = ?, endereco = ?, status = ?
       WHERE id = ?`,
      [nome, cpf, telefone, endereco, status, id]
    );

    res.json({ mensagem: 'Cliente atualizado com sucesso!' });
  } catch (err) {
    res.status(500).json(err);
  }
};

const excluirCliente = async (req, res) => {
  const { id } = req.params;

  try {
    await db.query('DELETE FROM clientes WHERE id = ?', [id]);

    res.json({ mensagem: 'Cliente removido com sucesso!' });
  } catch (err) {
    res.status(500).json(err);
  }
};

module.exports = {
  listarClientes,
  criarCliente,
  atualizarCliente,
  excluirCliente
};