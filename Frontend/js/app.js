let clienteEditandoId = null;
let clienteParaExcluir = null;
let paginaAtual = 1;
const clientesPorPagina = 5;

const form = document.getElementById('clienteForm');
const tabela = document.getElementById('clientesTabela');
const busca = document.getElementById('busca');

const modal = document.getElementById('modal');
const btnCancelar = document.getElementById('btnCancelar');
const btnConfirmar = document.getElementById('btnConfirmar');

const toast = document.getElementById('toast');

const inputCPF = document.getElementById('cpf');
const inputTelefone = document.getElementById('telefone');

function mostrarToast(mensagem, tipo = 'sucesso') {
  toast.textContent = mensagem;
  toast.className = tipo === 'erro' ? 'toast erro' : 'toast';
  toast.style.display = 'block';

  setTimeout(() => {
    toast.style.display = 'none';
  }, 3000);
}

function validarCPF(cpf) {
  const cpfLimpo = cpf.replace(/\D/g, '');
  return cpfLimpo.length === 11;
}

function validarTelefone(telefone) {
  const telefoneLimpo = telefone.replace(/\D/g, '');
  return telefoneLimpo.length === 11;
}

async function listarClientes(filtro = '') {
  const clientes = await buscarClientes();

  const clientesFiltrados = clientes.filter((cliente) =>
    cliente.nome.toLowerCase().includes(filtro.toLowerCase())
  );

  const totalPaginas = Math.ceil(clientesFiltrados.length / clientesPorPagina) || 1;

  if (paginaAtual > totalPaginas) {
    paginaAtual = totalPaginas;
  }

  const inicio = (paginaAtual - 1) * clientesPorPagina;
  const fim = inicio + clientesPorPagina;
  const clientesPaginados = clientesFiltrados.slice(inicio, fim);

  document.getElementById('totalClientes').textContent = clientes.length;

  document.getElementById('clientesAtivos').textContent =
    clientes.filter((cliente) => cliente.status === 'ATIVO').length;

  document.getElementById('clientesInativos').textContent =
    clientes.filter((cliente) => cliente.status === 'INATIVO').length;

  document.getElementById('infoPagina').textContent =
    `Página ${paginaAtual} de ${totalPaginas}`;

  tabela.innerHTML = '';

  clientesPaginados.forEach((cliente) => {
    const linha = document.createElement('tr');

    linha.innerHTML = `
      <td>${cliente.id}</td>
      <td>${cliente.nome}</td>
      <td>${cliente.cpf}</td>
      <td>${cliente.telefone}</td>
      <td>${cliente.endereco}</td>
      <td>${cliente.status}</td>
      <td>
        <button onclick='editarCliente(${JSON.stringify(cliente)})'>Editar</button>
        <button class="btn-delete" onclick="excluirCliente(${cliente.id})">Excluir</button>
      </td>
    `;

    tabela.appendChild(linha);
  });
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const cliente = {
    nome: document.getElementById('nome').value,
    cpf: document.getElementById('cpf').value,
    telefone: document.getElementById('telefone').value,
    endereco: document.getElementById('endereco').value,
    status: document.getElementById('status').value
  };

  if (!validarCPF(cliente.cpf)) {
    mostrarToast('CPF deve conter exatamente 11 números.', 'erro');
    return;
  }

  if (!validarTelefone(cliente.telefone)) {
    mostrarToast('Telefone deve conter exatamente 11 números.', 'erro');
    return;
  }

  if (clienteEditandoId) {
    await atualizarClienteAPI(clienteEditandoId, cliente);
    mostrarToast('Cliente atualizado com sucesso!');
    clienteEditandoId = null;
    document.querySelector('button[type="submit"]').textContent = 'Cadastrar';
  } else {
    await cadastrarClienteAPI(cliente);
    mostrarToast('Cliente cadastrado com sucesso!');
  }

  form.reset();
  listarClientes(busca.value);
});

function editarCliente(cliente) {
  clienteEditandoId = cliente.id;

  document.getElementById('nome').value = cliente.nome;
  document.getElementById('cpf').value = cliente.cpf;
  document.getElementById('telefone').value = cliente.telefone;
  document.getElementById('endereco').value = cliente.endereco;
  document.getElementById('status').value = cliente.status;

  document.querySelector('button[type="submit"]').textContent = 'Atualizar';
}

function excluirCliente(id) {
  clienteParaExcluir = id;
  modal.style.display = 'flex';
}

btnCancelar.addEventListener('click', () => {
  clienteParaExcluir = null;
  modal.style.display = 'none';
});

btnConfirmar.addEventListener('click', async () => {
  if (clienteParaExcluir) {
    await excluirClienteAPI(clienteParaExcluir);

    mostrarToast('Cliente excluído com sucesso!');

    clienteParaExcluir = null;
    modal.style.display = 'none';

    listarClientes(busca.value);
  }
});

busca.addEventListener('input', () => {
  paginaAtual = 1;
  listarClientes(busca.value);
});

document.getElementById('btnAnterior').addEventListener('click', () => {
  if (paginaAtual > 1) {
    paginaAtual--;
    listarClientes(busca.value);
  }
});

document.getElementById('btnProxima').addEventListener('click', async () => {
  const clientes = await buscarClientes();

  const clientesFiltrados = clientes.filter((cliente) =>
    cliente.nome.toLowerCase().includes(busca.value.toLowerCase())
  );

  const totalPaginas = Math.ceil(clientesFiltrados.length / clientesPorPagina) || 1;

  if (paginaAtual < totalPaginas) {
    paginaAtual++;
    listarClientes(busca.value);
  }
});

inputCPF.addEventListener('input', () => {
  let valor = inputCPF.value.replace(/\D/g, '');

  valor = valor.slice(0, 11);
  valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
  valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
  valor = valor.replace(/(\d{3})(\d{1,2})$/, '$1-$2');

  inputCPF.value = valor;
});

inputTelefone.addEventListener('input', () => {
  let valor = inputTelefone.value.replace(/\D/g, '');

  valor = valor.slice(0, 11);
  valor = valor.replace(/(\d{2})(\d)/, '($1) $2');
  valor = valor.replace(/(\d{5})(\d)/, '$1-$2');

  inputTelefone.value = valor;
});

listarClientes();