document.addEventListener('DOMContentLoaded', () => {
    // Elementos de Modo
    const btnModoNaoLogado = document.getElementById('btnModoNaoLogado');
    const btnModoLogado = document.getElementById('btnModoLogado');
    const subtituloPagina = document.getElementById('subtituloPagina');

    // Formulários e Grupos
    const formSolicitar = document.getElementById('formSolicitarCodigo');
    const formRedefinir = document.getElementById('formRedefinirSenha');
    const grupoCodigo = document.getElementById('grupoCodigo');
    const grupoSenhaAtual = document.getElementById('grupoSenhaAtual');
    const feedbackGeral = document.getElementById('feedbackGeral');

    // Inputs
    const inputIdentificador = document.getElementById('identificador');
    const inputCodigo = document.getElementById('codigoVerificacao');
    const inputSenhaAtual = document.getElementById('senhaAtual');
    const inputNovaSenha = document.getElementById('novaSenha');
    const inputConfirmarSenha = document.getElementById('confirmarSenha');

    // Mensagens de Erro
    const erroIdentificador = document.getElementById('erroIdentificador');
    const erroCodigo = document.getElementById('erroCodigo');
    const erroSenhaAtual = document.getElementById('erroSenhaAtual');
    const erroNovaSenha = document.getElementById('erroNovaSenha');
    const erroConfirmarSenha = document.getElementById('erroConfirmarSenha');

    let usuarioLogado = false;

    // 1. Alternar entre Modo Não Logado e Modo Logado
    function ativarModoNaoLogado() {
        usuarioLogado = false;
        btnModoNaoLogado.classList.add('active');
        btnModoLogado.classList.remove('active');
        subtituloPagina.textContent = 'Recuperação de Acesso • Gama - DF';

        formSolicitar.classList.remove('hidden');
        formRedefinir.classList.add('hidden');
        grupoCodigo.classList.remove('hidden');
        grupoSenhaAtual.classList.add('hidden');
        limparFeedback();
    }

    function ativarModoLogado() {
        usuarioLogado = true;
        btnModoLogado.classList.add('active');
        btnModoNaoLogado.classList.remove('active');
        subtituloPagina.textContent = 'Alteração de Senha Interna • Gama - DF';

        formSolicitar.classList.add('hidden');
        formRedefinir.classList.remove('hidden');
        grupoCodigo.classList.add('hidden');
        grupoSenhaAtual.classList.remove('hidden');
        limparFeedback();
    }

    btnModoNaoLogado.addEventListener('click', ativarModoNaoLogado);
    btnModoLogado.addEventListener('click', ativarModoLogado);

    // 2. Botões de Mostrar/Ocultar Senha
    document.querySelectorAll('.btn-eye').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            const inputAlvo = document.getElementById(targetId);
            if (inputAlvo.type === 'password') {
                inputAlvo.type = 'text';
                btn.textContent = '🙈';
            } else {
                inputAlvo.type = 'password';
                btn.textContent = '👁️';
            }
        });
    });

    function limparFeedback() {
        feedbackGeral.style.display = 'none';
        document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');
        document.querySelectorAll('input').forEach(el => el.classList.remove('input-error'));
    }

    // Limpa erros ao digitar
    document.querySelectorAll('input').forEach(input => {
        input.addEventListener('input', () => {
            input.classList.remove('input-error');
            const errorEl = input.closest('.input-group').querySelector('.error-msg');
            if (errorEl) errorEl.textContent = '';
        });
    });

    // 3. Etapa 1: Envio do Código (Não Logado)
    formSolicitar.addEventListener('submit', (e) => {
        e.preventDefault();
        limparFeedback();

        const valor = inputIdentificador.value.trim();
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const apenasNumeros = valor.replace(/\D/g, '');

        if (valor === '' || (!regexEmail.test(valor) && apenasNumeros.length !== 14)) {
            erroIdentificador.textContent = 'Informe um e-mail válido ou CNPJ com 14 dígitos.';
            inputIdentificador.classList.add('input-error');
            return;
        }

        const btn = document.getElementById('btnEnviarCodigo');
        btn.disabled = true;
        btn.textContent = 'Enviando código...';

        setTimeout(() => {
            btn.disabled = false;
            btn.textContent = 'Enviar Código de Verificação';

            formSolicitar.classList.add('hidden');
            formRedefinir.classList.remove('hidden');

            feedbackGeral.className = 'feedback-box sucesso';
            feedbackGeral.textContent = 'Código enviado! Verifique seu e-mail e digite o código abaixo.';
            feedbackGeral.style.display = 'block';
        }, 1000);
    });

    // 4. Etapa 2: Validar e Salvar Nova Senha (Ambos os modos)
    formRedefinir.addEventListener('submit', (e) => {
        e.preventDefault();
        limparFeedback();
        let valido = true;

        if (!usuarioLogado) {
            const codigo = inputCodigo.value.trim();
            if (!/^\d{6}$/.test(codigo)) {
                erroCodigo.textContent = 'Digite o código numérico de 6 dígitos.';
                inputCodigo.classList.add('input-error');
                valido = false;
            }
        } else {
            if (inputSenhaAtual.value.trim().length < 6) {
                erroSenhaAtual.textContent = 'Informe sua senha atual.';
                inputSenhaAtual.classList.add('input-error');
                valido = false;
            }
        }

        const novaSenha = inputNovaSenha.value.trim();
        const confirmarSenha = inputConfirmarSenha.value.trim();

        if (novaSenha.length < 6) {
            erroNovaSenha.textContent = 'A nova senha deve ter no mínimo 6 caracteres.';
            inputNovaSenha.classList.add('input-error');
            valido = false;
        }

        if (confirmarSenha !== novaSenha || confirmarSenha === '') {
            erroConfirmarSenha.textContent = 'As senhas não coincidem.';
            inputConfirmarSenha.classList.add('input-error');
            valido = false;
        }

        if (!valido) return;

        const btnSalvar = document.getElementById('btnSalvarSenha');
        btnSalvar.disabled = true;
        btnSalvar.textContent = 'Atualizando senha...';

        setTimeout(() => {
            btnSalvar.disabled = false;
            btnSalvar.textContent = 'Salvar Nova Senha';

            feedbackGeral.className = 'feedback-box sucesso';
            feedbackGeral.textContent = usuarioLogado 
                ? 'Senha alterada com sucesso no seu painel!' 
                : 'Senha redefinida! Você já pode fazer login com a nova senha.';
            feedbackGeral.style.display = 'block';

            formRedefinir.reset();
        }, 1100);
    });
});
