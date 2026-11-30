
const API_URL = 'http://localhost:3000/clientes';

// Configurar cabeçalhos com o token JWT
function obterHeaders() {
  const token = localStorage.getItem('token');

  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  };
}

// Verificar resposta da API
function verificarResposta(resposta) {
  if (resposta.status === 401) {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');

    window.location.href = 'login.html';

    throw new Error('Sessão inválida ou expirada.');
  }

  if (!resposta.ok) {
    throw new Error('Erro na requisição à API.');
  }

  return resposta;
}

// Buscar clientes
async function buscarClientes() {
  const resposta = await fetch(API_URL, {
    method: 'GET',
    headers: obterHeaders()
  });

  verificarResposta(resposta);

  return await resposta.json();
}

// Cadastrar cliente
async function cadastrarClienteAPI(cliente) {
  const resposta = await fetch(API_URL, {
    method: 'POST',
    headers: obterHeaders(),
    body: JSON.stringify(cliente)
  });

  verificarResposta(resposta);
}

// Atualizar cliente
async function atualizarClienteAPI(id, cliente) {
  const resposta = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: obterHeaders(),
    body: JSON.stringify(cliente)
  });

  verificarResposta(resposta);
}

// Excluir cliente
async function excluirClienteAPI(id) {
  const resposta = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
    headers: obterHeaders()
  });

  verificarResposta(resposta);
}
