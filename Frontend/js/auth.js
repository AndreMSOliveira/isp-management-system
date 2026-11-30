
function verificarAutenticacao() {
    const token = localStorage.getItem('token');

    if (!token || token === 'undefined' || token === 'null') {
        window.location.replace('/login.html');
        return false;
    }

    return true;
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');

    window.location.replace('/login.html');
}

verificarAutenticacao();


document.addEventListener('DOMContentLoaded', () => {
    const dadosUsuario = localStorage.getItem('usuario');

    if (!dadosUsuario) return;

    try {
        const usuario = JSON.parse(dadosUsuario);

        const nomeUsuario =
            document.getElementById('nomeUsuario');

        if (nomeUsuario) {
            nomeUsuario.textContent = `Olá, ${usuario.nome}`;
        }

    } catch (erro) {
        logout();
    }
});
