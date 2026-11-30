
const API_URL = '/login';

const form = document.getElementById('loginForm');
const erroLogin = document.getElementById('erroLogin');

form.addEventListener('submit', async (event) => {
    event.preventDefault();

    erroLogin.textContent = '';

    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;

    try {
        const resposta = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email,
                senha
            })
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            erroLogin.textContent = dados.mensagem;
            return;
        }

        // Armazenar token JWT
        localStorage.setItem('token', dados.token);

        // Armazenar dados do usuário
        localStorage.setItem(
            'usuario',
            JSON.stringify(dados.usuario)
        );

        window.location.href = 'index.html';

    } catch (erro) {
        erroLogin.textContent = 'Erro ao conectar com o servidor.';
        console.error(erro);
    }
});
