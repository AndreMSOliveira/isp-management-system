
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

// Modal de cadastro e edição

const modalCliente = document.getElementById('modalCliente');

const btnNovoCliente = document.getElementById('btnNovoCliente');

const btnFecharCliente = document.getElementById('btnFecharCliente');

const tituloModalCliente = document.getElementById('tituloModalCliente');

const btnSalvarCliente = document.getElementById('btnSalvarCliente');

const btnAnterior = document.getElementById('btnAnterior');
const btnProxima = document.getElementById('btnProxima');

let totalPaginas = 1;
let versaoListagem = 0;


// Criar célula da tabela

function criarCelula(valor) {

    const celula = document.createElement('td');

    celula.textContent = valor ?? '';

    return celula;
}


// Listar clientes

async function listarClientes(filtro = '') {

    const versao = ++versaoListagem;

    try {

        const clientes = await buscarClientes();

        if (versao !== versaoListagem) return;

        if (!Array.isArray(clientes)) {
            throw new Error('Resposta inválida da API.');
        }

        const clientesFiltrados = clientes.filter(cliente =>
            cliente.nome.toLowerCase().includes(
                filtro.toLowerCase()
            )
        );

        totalPaginas = Math.ceil(
            clientesFiltrados.length / clientesPorPagina
        ) || 1;

        if (paginaAtual > totalPaginas) {
            paginaAtual = totalPaginas;
        }

        const inicio = (paginaAtual - 1) * clientesPorPagina;

        const fim = inicio + clientesPorPagina;

        const clientesPaginados = clientesFiltrados.slice(
            inicio, fim
        );

        // Indicadores

        document.getElementById('totalClientes').textContent =
            clientes.length;

        document.getElementById('clientesAtivos').textContent =
            clientes.filter(
                cliente => cliente.status === 'ATIVO'
            ).length;

        document.getElementById('clientesInativos').textContent =
            clientes.filter(
                cliente => cliente.status === 'INATIVO'
            ).length;

        // Paginação

        document.getElementById('infoPagina').textContent =
            `Página ${paginaAtual} de ${totalPaginas}`;

        btnAnterior.disabled = paginaAtual <= 1;

        btnProxima.disabled = paginaAtual >= totalPaginas;

        tabela.innerHTML = '';

        // Nenhum resultado

        if (clientesPaginados.length === 0) {

            const linha = document.createElement('tr');

            const celula = criarCelula(
                'Nenhum cliente encontrado.'
            );

            celula.colSpan = 7;

            celula.style.textAlign = 'center';

            linha.appendChild(celula);

            tabela.appendChild(linha);

            return;
        }

        // Renderizar clientes

        clientesPaginados.forEach(cliente => {

            const linha = document.createElement('tr');

            linha.appendChild(criarCelula(cliente.id));

            linha.appendChild(criarCelula(cliente.nome));

            linha.appendChild(criarCelula(cliente.cpf));

            linha.appendChild(criarCelula(cliente.telefone));

            linha.appendChild(criarCelula(cliente.endereco));

            // Status

            const celulaStatus = document.createElement('td');

            const status = document.createElement('span');

            status.textContent = cliente.status;

            status.className = cliente.status === 'ATIVO'
                ? 'status-ativo'
                : 'status-inativo';

            celulaStatus.appendChild(status);

            linha.appendChild(celulaStatus);

            // Botões de ação

            const celulaAcoes = document.createElement('td');

            const btnEditar = document.createElement('button');

            btnEditar.textContent = 'Editar';

            btnEditar.className = 'btn-editar';

            btnEditar.addEventListener('click', () => {
                editarCliente(cliente);
            });

            const btnExcluir = document.createElement('button');

            btnExcluir.textContent = 'Excluir';

            btnExcluir.className = 'btn-delete';

            btnExcluir.addEventListener('click', () => {
                excluirCliente(cliente.id);
            });

            celulaAcoes.appendChild(btnEditar);

            celulaAcoes.appendChild(btnExcluir);

            linha.appendChild(celulaAcoes);

            tabela.appendChild(linha);

        });

    } catch (erro) {

        if (versao !== versaoListagem) return;

        console.error(erro);

        mostrarToast(
            'Erro ao carregar clientes.',
            'erro'
        );
    }
}


// Abrir modal de cadastro

function abrirNovoCliente() {

    clienteEditandoId = null;

    form.reset();

    tituloModalCliente.textContent = 'Novo cliente';

    btnSalvarCliente.textContent = 'Cadastrar';

    modalCliente.showModal();
}


// Fechar modal

function fecharModalCliente() {

    modalCliente.close();
}


// Limpar estado ao fechar

modalCliente.addEventListener('close', () => {

    form.reset();

    clienteEditandoId = null;

    btnSalvarCliente.textContent = 'Cadastrar';

});


// Cadastrar ou atualizar cliente

form.addEventListener('submit', async (event) => {

    event.preventDefault();

    const cliente = {

        nome: document.getElementById('nome').value.trim(),

        cpf: document.getElementById('cpf').value,

        telefone: document.getElementById('telefone').value,

        endereco: document.getElementById('endereco').value.trim(),

        status: document.getElementById('status').value

    };

    if (!cliente.nome || !cliente.endereco) {

        mostrarToast(
            'Preencha todos os campos obrigatórios.',
            'erro'
        );

        return;
    }

    if (!validarCPF(cliente.cpf)) {

        mostrarToast(
            'CPF deve conter exatamente 11 números.',
            'erro'
        );

        return;
    }

    if (!validarTelefone(cliente.telefone)) {

        mostrarToast(
            'Telefone deve conter exatamente 11 números.',
            'erro'
        );

        return;
    }

    btnSalvarCliente.disabled = true;

    try {

        if (clienteEditandoId !== null) {

            await atualizarClienteAPI(
                clienteEditandoId, cliente
            );

            mostrarToast(
                'Cliente atualizado com sucesso!'
            );

        } else {

            await cadastrarClienteAPI(cliente);

            mostrarToast(
                'Cliente cadastrado com sucesso!'
            );
        }

        fecharModalCliente();

        await listarClientes(busca.value);

    } catch (erro) {

        console.error(erro);

        mostrarToast(
            erro.message || 'Erro ao salvar cliente.',
            'erro'
        );

    } finally {

        btnSalvarCliente.disabled = false;
    }

});


// Editar cliente

function editarCliente(cliente) {

    clienteEditandoId = cliente.id;

    document.getElementById('nome').value = cliente.nome;

    document.getElementById('cpf').value = cliente.cpf;

    document.getElementById('telefone').value = cliente.telefone;

    document.getElementById('endereco').value = cliente.endereco;

    document.getElementById('status').value = cliente.status;

    tituloModalCliente.textContent = 'Editar cliente';

    btnSalvarCliente.textContent = 'Atualizar';

    modalCliente.showModal();
}


// Excluir cliente

function excluirCliente(id) {

    clienteParaExcluir = id;

    modal.style.display = 'flex';
}


// Eventos do modal de cadastro

btnNovoCliente.addEventListener(
    'click', abrirNovoCliente
);

btnFecharCliente.addEventListener(
    'click', fecharModalCliente
);


// Busca

busca.addEventListener('input', () => {

    paginaAtual = 1;

    listarClientes(busca.value);

});


// Página anterior

btnAnterior.addEventListener('click', () => {

    if (paginaAtual > 1) {

        paginaAtual--;

        listarClientes(busca.value);
    }

});


// Próxima página

btnProxima.addEventListener('click', () => {

    if (paginaAtual < totalPaginas) {

        paginaAtual++;

        listarClientes(busca.value);
    }

});


// Máscara de CPF

inputCPF.addEventListener('input', () => {

    let valor = inputCPF.value.replace(/\D/g, '');

    valor = valor.slice(0, 11);

    valor = valor.replace(/(\d{3})(\d)/, '$1.$2');

    valor = valor.replace(/(\d{3})(\d)/, '$1.$2');

    valor = valor.replace(/(\d{3})(\d{1,2})$/, '$1-$2');

    inputCPF.value = valor;

});


// Máscara de telefone

inputTelefone.addEventListener('input', () => {

    let valor = inputTelefone.value.replace(/\D/g, '');

    valor = valor.slice(0, 11);

    valor = valor.replace(/(\d{2})(\d)/, '($1) $2');

    valor = valor.replace(/(\d{5})(\d)/, '$1-$2');

    inputTelefone.value = valor;

});


// Inicializar página

listarClientes();
