
// ================= FORMULÁRIO =================

const formulario = document.getElementById('formulario');

formulario.addEventListener('submit', function(evento) {

    // Impede o envio padrão
    evento.preventDefault();

    // Captura os valores
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const mensagem = document.getElementById('mensagem').value;

    // Expressão para validar e-mail
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    // Verifica se os campos estão vazios
    if(nome === '' || email === '' || mensagem === '') {

        alert('Preencha todos os campos!');
        return;
    }


    // Verifica se o e-mail é válido
    if(!emailValido.test(email)) {

        alert('Digite um e-mail válido!');
        return;
    }


    // Mensagem de sucesso
    document.getElementById('confirmacao').innerText =
        'Mensagem enviada com sucesso!';


    // Limpa o formulário
    formulario.reset();

});


// ================= TEMA ESCURO =================

const temaBtn = document.getElementById('tema-btn');

// Alterna o tema

temaBtn.addEventListener('click', () => {

    document.body.classList.toggle('light-mode');

});
