const form = document.querySelector('.formulario');
const botao = form.querySelector('.enviar');

const nomeInput = document.getElementById('Nome');
const emailInput = document.getElementById('email');
const telefoneInput = document.getElementById('telefone');
const mensagemInput = form.querySelector('.msg');

function checarCampos() {
    if(
        nomeInput.value.trim() !== '' &&
        emailInput.value.trim() !== '' &&
        telefoneInput.value.trim() !== '' &&
        mensagemInput.value.trim() !== ''
    ) {
        botao.disabled = false; 
        botao.classList.remove('botao-desabilitado'); 
    } else {
        botao.disabled = true; 
        botao.classList.add('botao-desabilitado'); 
    }
}

[nomeInput, emailInput, telefoneInput, mensagemInput].forEach(input => {
    input.addEventListener('input', checarCampos);
});

botao.disabled = true;
botao.classList.add('botao-desabilitado');

form.addEventListener('submit', function(event){
    event.preventDefault(); 
    let formValido = true;

    const erroNome = document.querySelector('.ErroNome');
    if(nomeInput.value.trim() === '') {
        erroNome.textContent = "Campo obrigatório.";
        nomeInput.classList.add('input-erro');
        formValido = false;
    } else {
        erroNome.textContent = "";
        nomeInput.classList.remove('input-erro');
        nomeInput.classList.add('input-ok');
    }

    const erroEmail = document.querySelector('.ErroEmail');
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(emailInput.value.trim() === '') {
        erroEmail.textContent = "Campo obrigatório.";
        emailInput.classList.add('input-erro');
        formValido = false;
    } else if(!regexEmail.test(emailInput.value.trim())) {
        erroEmail.textContent = "Email inválido.";
        emailInput.classList.add('input-erro');
        formValido = false;
    } else {
        erroEmail.textContent = "";
        emailInput.classList.remove('input-erro');
        emailInput.classList.add('input-ok');
    }

    const erroTel = document.querySelector('.ErroTel');
    const regexTelefone = /^\(?\d{2}\)?\d{4,5}-?\d{4}$/;
    if(telefoneInput.value.trim() === '') {
        erroTel.textContent = "Campo obrigatório.";
        telefoneInput.classList.add('input-erro');
        formValido = false;
    } else if(!regexTelefone.test(telefoneInput.value.trim())) {
        erroTel.textContent = "Telefone inválido.";
        telefoneInput.classList.add('input-erro');
        formValido = false;
    } else {
        erroTel.textContent = "";
        telefoneInput.classList.remove('input-erro');
        telefoneInput.classList.add('input-ok');
    }

    let msgSpan = mensagemInput.nextElementSibling;
    if(!msgSpan || !msgSpan.classList.contains('erro-msg')) {
        msgSpan = document.createElement('span');
        msgSpan.classList.add('erro', 'erro-msg');
        mensagemInput.parentNode.insertBefore(msgSpan, mensagemInput.nextSibling);
    }
    if(mensagemInput.value.trim() === '') {
        msgSpan.textContent = "Campo obrigatório.";
        mensagemInput.classList.add('input-erro');
        formValido = false;
    } else {
        msgSpan.textContent = "";
        mensagemInput.classList.remove('input-erro');
        mensagemInput.classList.add('input-ok');
    }

    if(formValido) {
        const numeroWhats = "5511999999999"; // substitua pelo seu número com DDD e código do país
        const texto = `Olá, meu nome é ${nomeInput.value}.\nMeu e-mail: ${emailInput.value}\nTelefone: ${telefoneInput.value}\n\nEste é o meu caso: ${mensagemInput.value}`;
        const link = `https://wa.me/${numeroWhats}?text=${encodeURIComponent(texto)}`;

        window.open(link, "_blank");
    }
});
