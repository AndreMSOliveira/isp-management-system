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