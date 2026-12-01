document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formLoginRestaurante');
    const inputEmail = document.getElementById('email');
    const inputSenha = document.getElementById('senha');
    const btnToggleSenha = document.getElementById('toggleSenha');
    const btnEntrar = document.getElementById('btnEntrar');
    const erroEmail = document.getElementById('erroEmail');
    const erroSenha = document.getElementById('erroSenha');
    const feedbackGeral = document.getElementById('feedbackGeral');
    btnToggleSenha.addEventListener('click', () => {
        const tipoAtual = inputSenha.getAttribute('type');
        if (tipoAtual === 'password') {
            inputSenha.setAttribute('type', 'text');
            btnToggleSenha.textContent = '🙈';
        } else {
            inputSenha.setAttribute('type', 'password');
            btnToggleSenha.textContent = '👁️';
        }
    });
    inputEmail.addEventListener('input', () => {
        inputEmail.classList.remove('input-error');
        erroEmail.textContent = '';
        feedbackGeral.style.display = 'none';
    });

    inputSenha.addEventListener('input', () => {
        inputSenha.classList.remove('input-error');
        erroSenha.textContent = '';
        feedbackGeral.style.display = 'none';
    });

    form.addEventListener('submit', (evento) => {
        evento.preventDefault();
        let formularioValido = true;

        const valorLogin = inputEmail.value.trim();
        const valorSenha = inputSenha.value.trim();

        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const apenasNumeros = valorLogin.replace(/\D/g, '');

        if (valorLogin === '') {
            erroEmail.textContent = 'Por favor, informe o e-mail ou CNPJ do restaurante.';
            inputEmail.classList.add('input-error');
            formularioValido = false;
        } else if (!regexEmail.test(valorLogin) && apenasNumeros.length !== 14) {
            erroEmail.textContent = 'Digite um e-mail válido ou um CNPJ com 14 dígitos.';
            inputEmail.classList.add('input-error');
            formularioValido = false;
        }

        if (valorSenha === '') {
            erroSenha.textContent = 'Por favor, digite sua senha.';
            inputSenha.classList.add('input-error');
            formularioValido = false;
        } else if (valorSenha.length < 6) {
            erroSenha.textContent = 'A senha deve ter pelo menos 6 caracteres.';
            inputSenha.classList.add('input-error');
            formularioValido = false;
        }

        if (!formularioValido) return;

        btnEntrar.disabled = true;
        btnEntrar.textContent = 'Verificando credenciais...';

        setTimeout(() => {
            btnEntrar.disabled = false;
            btnEntrar.textContent = 'Acessar Painel do Restaurante';

            feedbackGeral.className = 'feedback-box sucesso';
            feedbackGeral.textContent = 'Login realizado com sucesso! Redirecionando para o painel do GamaFood...';
            feedbackGeral.style.display = 'block';
        }, 1200);
    });
});
