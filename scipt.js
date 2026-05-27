// Seleciona o formulário e os inputs
const formCadastro = document.querySelector('#form-cadastro');
const campoNome = document.querySelector('#nome');
const campoEmail = document.querySelector('#email');
const campoSenha = document.querySelector('#senha');
const campoConfirmacao = document.querySelector('#confirmacao-senha');

// Escuta o envio do formulário
formCadastro.addEventListener('submit', function(evento) {
    // Evita que a página recarregue ao enviar
    evento.preventDefault(); 

    // Executa as validações
    validarFormulario();
});

function validarFormulario() {
    const nomeValor = campoNome.value.trim();
    const emailValor = campoEmail.value.trim();
    const senhaValor = campoSenha.value.trim();
    const confirmacaoValor = campoConfirmacao.value.trim();

    // 1. Verifica se os campos estão vazios
    if (nomeValor === '') {
        alert('Por favor, preencha o seu nome.');
        return;
    }

    if (emailValor === '') {
        alert('Por favor, preencha o seu e-mail.');
        return;
    }

    // 2. Valida o formato do e-mail
    if (!validaEmail(emailValor)) {
        alert('Por favor, digite um e-mail válido.');
        return;
    }

    // 3. Valida a senha (ex: mínimo de 6 caracteres)
    if (senhaValor.length < 6) {
        alert('A senha deve ter pelo menos 6 caracteres.');
        return;
    }

    // 4. Verifica se a confirmação de senha é igual
    if (senhaValor !== confirmacaoValor) {
        alert('As senhas não conferem.');
        return;
    }

    // Se tudo estiver correto, o cadastro é concluído
    alert('Cadastro realizado com sucesso!');
    formCadastro.reset(); // Limpa o formulário
}

// Função auxiliar para checar o e-mail usando Regex
function validaEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}