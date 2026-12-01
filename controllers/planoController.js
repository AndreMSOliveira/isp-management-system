
const planoModel = require('../models/planoModel');

// Validar dados do plano
function validarPlano(plano) {
    const {
        nome,
        velocidade_download,
        velocidade_upload,
        valor,
        descricao,
        status
    } = plano;

    if (typeof nome !== 'string' ||
        !nome.trim() || nome.length > 100) {
        return 'Informe um nome válido.';
    }

    if (!Number.isInteger(velocidade_download) ||
        velocidade_download <= 0 ||
        velocidade_download > 2147483647) {
        return 'Velocidade de download inválida.';
    }

    if (!Number.isInteger(velocidade_upload) ||
        velocidade_upload <= 0 ||
        velocidade_upload > 2147483647) {
        return 'Velocidade de upload inválida.';
    }

    if (typeof valor !== 'number' ||
        !Number.isFinite(valor) ||
        valor <= 0 || valor > 99999999.99) {
        return 'Informe um valor válido.';
    }

    if (descricao != null &&
        (typeof descricao !== 'string' ||
        descricao.length > 255)) {
        return 'Descrição inválida.';
    }

    if (!['ATIVO', 'INATIVO'].includes(status)) {
        return 'Status inválido.';
    }

    return null;
}

// Listar planos
async function listar(req, res) {
    try {
        const planos = await planoModel.listarPlanos();

        res.json(planos);

    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            mensagem: 'Erro ao listar planos.'
        });
    }
}

// Buscar plano pelo ID
async function buscarPorId(req, res) {
    try {
        const plano = await planoModel.buscarPlanoPorId(
            req.params.id
        );

        if (!plano) {
            return res.status(404).json({
                mensagem: 'Plano não encontrado.'
            });
        }

        res.json(plano);

    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            mensagem: 'Erro ao buscar plano.'
        });
    }
}

// Cadastrar plano
async function cadastrar(req, res) {
    try {
        const plano = {
            ...req.body,
            status: req.body.status ?? 'ATIVO'
        };

        const erroValidacao = validarPlano(plano);

        if (erroValidacao) {
            return res.status(400).json({
                mensagem: erroValidacao
            });
        }

        const id = await planoModel.cadastrarPlano(plano);

        res.status(201).json({
            mensagem: 'Plano cadastrado com sucesso!',
            id
        });

    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            mensagem: 'Erro ao cadastrar plano.'
        });
    }
}

// Atualizar plano
async function atualizar(req, res) {
    try {
        const erroValidacao = validarPlano(req.body);

        if (erroValidacao) {
            return res.status(400).json({
                mensagem: erroValidacao
            });
        }

        const resultado = await planoModel.atualizarPlano(
            req.params.id,
            req.body
        );

        if (!resultado) {
            return res.status(404).json({
                mensagem: 'Plano não encontrado.'
            });
        }

        res.json({
            mensagem: 'Plano atualizado com sucesso!'
        });

    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            mensagem: 'Erro ao atualizar plano.'
        });
    }
}

// Excluir plano
async function excluir(req, res) {
    try {
        const resultado = await planoModel.excluirPlano(
            req.params.id
        );

        if (!resultado) {
            return res.status(404).json({
                mensagem: 'Plano não encontrado.'
            });
        }

        res.json({
            mensagem: 'Plano excluído com sucesso!'
        });

    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            mensagem: 'Erro ao excluir plano.'
        });
    }
}

module.exports = {
    listar,
    buscarPorId,
    cadastrar,
    atualizar,
    excluir
};
