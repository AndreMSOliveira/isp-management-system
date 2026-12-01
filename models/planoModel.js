
const db = require('../config/db');

// Listar todos os planos
async function listarPlanos() {
    const [rows] = await db.query(
        'SELECT * FROM planos ORDER BY id ASC'
    );

    return rows;
}

// Buscar plano pelo ID
async function buscarPlanoPorId(id) {
    const [rows] = await db.query(
        'SELECT * FROM planos WHERE id = ?',
        [id]
    );

    return rows[0];
}

// Cadastrar novo plano
async function cadastrarPlano(plano) {
    const {
        nome,
        velocidade_download,
        velocidade_upload,
        valor,
        descricao,
        status
    } = plano;

    const [resultado] = await db.query(
        `INSERT INTO planos (
            nome,
            velocidade_download,
            velocidade_upload,
            valor,
            descricao,
            status
        ) VALUES (?, ?, ?, ?, ?, ?)`,
        [
            nome,
            velocidade_download,
            velocidade_upload,
            valor,
            descricao ?? null,
            status ?? 'ATIVO'
        ]
    );

    return resultado.insertId;
}

// Atualizar plano
async function atualizarPlano(id, plano) {
    const {
        nome,
        velocidade_download,
        velocidade_upload,
        valor,
        descricao,
        status
    } = plano;

    const [resultado] = await db.query(
        `UPDATE planos SET
            nome = ?,
            velocidade_download = ?,
            velocidade_upload = ?,
            valor = ?,
            descricao = ?,
            status = ?
        WHERE id = ?`,
        [
            nome,
            velocidade_download,
            velocidade_upload,
            valor,
            descricao ?? null,
            status,
            id
        ]
    );

    return resultado.affectedRows;
}

// Excluir plano
async function excluirPlano(id) {
    const [resultado] = await db.query(
        'DELETE FROM planos WHERE id = ?',
        [id]
    );

    return resultado.affectedRows;
}

module.exports = {
    listarPlanos,
    buscarPlanoPorId,
    cadastrarPlano,
    atualizarPlano,
    excluirPlano
};
