function mostrarToast(mensagem, tipo = 'sucesso') {
  toast.textContent = mensagem;

  if (tipo === 'erro') {
    toast.classList.add('erro');
  } else {
    toast.classList.remove('erro');
  }

  toast.style.display = 'block';

  setTimeout(() => {
    toast.style.display = 'none';
  }, 3000);
}