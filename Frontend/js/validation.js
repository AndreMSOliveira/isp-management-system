function validarCPF(cpf) {
  const cpfLimpo = cpf.replace(/\D/g, '');
  return cpfLimpo.length === 11;
}

function validarTelefone(telefone) {
  const telefoneLimpo = telefone.replace(/\D/g, '');
  return telefoneLimpo.length === 11;
}