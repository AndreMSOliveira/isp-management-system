const API_URL = 'http://localhost:3000/clientes';

async function buscarClientes() {
  const resposta = await fetch(API_URL);
  return await resposta.json();
}

async function cadastrarClienteAPI(cliente) {
  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(cliente)
  });
}

async function atualizarClienteAPI(id, cliente) {
  await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(cliente)
  });
}

async function excluirClienteAPI(id) {
  await fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  });
}