
// Elementos da página
const listaPlanos = document.getElementById('listaPlanos');
const modalPlano = document.getElementById('modalPlano');
const formPlano = document.getElementById('formPlano');

const btnNovoPlano = document.getElementById('btnNovoPlano');
const btnFecharModal = document.getElementById('btnFecharModal');

const tituloModal = document.getElementById('tituloModal');
const planoId = document.getElementById('planoId');

const campoNome = document.getElementById('nome');
const campoDownload = document.getElementById('download');
const campoUpload = document.getElementById('upload');
const campoValor = document.getElementById('valor');
const campoDescricao = document.getElementById('descricao');
const campoStatus = document.getElementById('status');


// Formatar valores em reais
function formatarMoeda(valor) {
    return Number(valor).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}


// Proteger textos exibidos no HTML
function escaparHTML(texto) {
    const elemento = document.createElement('div');

    elemento.textContent = texto ?? '';

    return elemento.innerHTML;
}


// Atualizar indicadores
function atualizarIndicadores(planos) {
    const total = planos.length;

    const ativos = planos.filter(
        plano => plano.status === 'ATIVO'
    ).length;

    const inativos = planos.filter(
        plano => plano.status === 'INATIVO'
    ).length;

    document.getElementById('totalPlanos').textContent = total;

    document.getElementById('planosAtivos').textContent = ativos;

    document.getElementById('planosInativos').textContent = inativos;
}


// Renderizar os cards
function renderizarPlanos(planos) {
    listaPlanos.innerHTML = '';

    if (planos.length === 0) {
        listaPlanos.textContent = 'Nenhum plano cadastrado.';
        return;
    }

    planos.forEach(plano => {

        const card = document.createElement('article');

        card.className = 'plano-card';

        const classeStatus = plano.status === 'ATIVO'
            ? 'status-ativo'
            : 'status-inativo';

        card.innerHTML = `
            <h3>${escaparHTML(plano.nome)}</h3>

            <span class="${classeStatus}">
                ${escaparHTML(plano.status)}
            </span>

            <div class="plano-velocidade">

                <p>⬇ Download: ${Number(plano.velocidade_download)} Mbps</p>

                <p>⬆ Upload: ${Number(plano.velocidade_upload)} Mbps</p>

            </div>

            <div class="plano-valor">
                ${formatarMoeda(plano.valor)}
                <small>/mês</small>
            </div>

            <p class="plano-descricao">
                ${escaparHTML(plano.descricao || 'Sem descrição')}
            </p>

            <div class="plano-acoes">

                <button class="btn-editar">
                    Editar
                </button>

                <button class="btn-excluir">
                    Excluir
                </button>

            </div>
        `;

        card.querySelector('.btn-editar')
            .addEventListener('click', () => {
                editarPlano(plano.id);
            });

        card.querySelector('.btn-excluir')
            .addEventListener('click', () => {
                excluirPlano(plano.id, plano.nome);
            });

        listaPlanos.appendChild(card);
    });
}


// Carregar planos da API
async function carregarPlanos() {
    try {

        const planos = await buscarPlanos();

        atualizarIndicadores(planos);

        renderizarPlanos(planos);

    } catch (erro) {

        console.error(erro);

        listaPlanos.textContent =
            'Erro ao carregar planos: ' + erro.message;
    }
}


// Abrir modal de cadastro
function abrirNovoPlano() {

    formPlano.reset();

    planoId.value = '';

    campoStatus.value = 'ATIVO';

    tituloModal.textContent = 'Novo plano';

    modalPlano.showModal();
}


// Fechar modal
function fecharModalPlano() {

    modalPlano.close();
}


// Abrir modal de edição
async function editarPlano(id) {
    try {

        const plano = await buscarPlanoPorId(id);

        planoId.value = plano.id;

        campoNome.value = plano.nome;

        campoDownload.value = plano.velocidade_download;

        campoUpload.value = plano.velocidade_upload;

        campoValor.value = plano.valor;

        campoDescricao.value = plano.descricao || '';

        campoStatus.value = plano.status;

        tituloModal.textContent = 'Editar plano';

        modalPlano.showModal();

    } catch (erro) {

        alert(erro.message);
    }
}


// Cadastrar ou atualizar plano
async function salvarPlano(evento) {

    evento.preventDefault();

    const id = planoId.value;

    const plano = {
        nome: campoNome.value.trim(),
        velocidade_download: Number(campoDownload.value),
        velocidade_upload: Number(campoUpload.value),
        valor: Number(campoValor.value),
        descricao: campoDescricao.value.trim(),
        status: campoStatus.value
    };

    const botaoSalvar = formPlano.querySelector(
        'button[type="submit"]'
    );

    botaoSalvar.disabled = true;

    try {

        let resultado;

        if (id) {

            resultado = await atualizarPlanoAPI(id, plano);

        } else {

            resultado = await cadastrarPlanoAPI(plano);
        }

        fecharModalPlano();

        await carregarPlanos();

        alert(resultado.mensagem);

    } catch (erro) {

        alert(erro.message);

    } finally {

        botaoSalvar.disabled = false;
    }
}


// Excluir plano
async function excluirPlano(id, nome) {

    const confirmar = confirm(
        `Deseja realmente excluir o plano "${nome}"?`
    );

    if (!confirmar) return;

    try {

        const resultado = await excluirPlanoAPI(id);

        await carregarPlanos();

        alert(resultado.mensagem);

    } catch (erro) {

        alert(erro.message);
    }
}


// Eventos
btnNovoPlano.addEventListener('click', abrirNovoPlano);

btnFecharModal.addEventListener('click', fecharModalPlano);

formPlano.addEventListener('submit', salvarPlano);


// Inicializar página
carregarPlanos();
