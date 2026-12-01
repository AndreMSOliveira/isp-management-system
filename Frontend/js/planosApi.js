
const PLANOS_API_URL = '/planos';

async function requisicaoPlanos(url, opcoes = {}) {
    const token = localStorage.getItem('token');

    const resposta = await fetch(url, {
        ...opcoes,
        headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer ' + token,
            ...opcoes.headers
        }
    });

    if (resposta.status === 401) {
        logout();
        throw new Error('Sessão inválida ou expirada.');
    }

    const dados = await resposta.json();

    if (!resposta.ok) {
        throw new Error(
            dados.mensagem || 'Erro na requisição.'
        );
    }

    return dados;
}

// Listar planos
async function buscarPlanos() {
    return requisicaoPlanos(PLANOS_API_URL);
}

// Buscar plano por ID
async function buscarPlanoPorId(id) {
    return requisicaoPlanos(`${PLANOS_API_URL}/${id}`);
}

// Cadastrar plano
async function cadastrarPlanoAPI(plano) {
    return requisicaoPlanos(PLANOS_API_URL, {
        method: 'POST',
        body: JSON.stringify(plano)
    });
}

// Atualizar plano
async function atualizarPlanoAPI(id, plano) {
    return requisicaoPlanos(`${PLANOS_API_URL}/${id}`, {
        method: 'PUT',
        body: JSON.stringify(plano)
    });
}

// Excluir plano
async function excluirPlanoAPI(id) {
    return requisicaoPlanos(`${PLANOS_API_URL}/${id}`, {
        method: 'DELETE'
    });
}
