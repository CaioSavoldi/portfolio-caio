const trilho = document.getElementById("trilho");
const anterior = document.getElementById("anterior");
const proximo = document.getElementById("proximo");

function rolar(direcao) {
    const largura = trilho.querySelector(".card").offsetWidth + 16;
    trilho.scrollBy({ left: direcao * largura, behavior: "smooth" });
}

anterior.addEventListener("click", () => rolar(-1));
proximo.addEventListener("click", () => rolar(1));

const formulario = document.getElementById("formulario");
const retorno = document.getElementById("retorno");

function mostrarErro(campo, mensagem) {
    document.getElementById("erro-" + campo.id).textContent = mensagem;
    campo.parentElement.classList.toggle("invalido", mensagem !== "");
}

function validar() {
    const nome = document.getElementById("nome");
    const email = document.getElementById("email");
    const mensagem = document.getElementById("mensagem");
    let valido = true;

    if (nome.value.trim().length < 2) {
        mostrarErro(nome, "Informe seu nome.");
        valido = false;
    } else {
        mostrarErro(nome, "");
    }

    const padraoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.value.trim() === "") {
        mostrarErro(email, "Informe seu e-mail.");
        valido = false;
    } else if (!padraoEmail.test(email.value.trim())) {
        mostrarErro(email, "Digite um e-mail válido.");
        valido = false;
    } else {
        mostrarErro(email, "");
    }

    if (mensagem.value.trim().length < 10) {
        mostrarErro(mensagem, "A mensagem precisa ter pelo menos 10 caracteres.");
        valido = false;
    } else {
        mostrarErro(mensagem, "");
    }

    return valido;
}

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    retorno.textContent = "";
    if (validar()) {
        retorno.textContent = "Mensagem enviada com sucesso! Obrigado pelo contato.";
        formulario.reset();
    }
});

formulario.addEventListener("reset", () => {
    retorno.textContent = "";
    ["nome", "email", "mensagem"].forEach((id) => {
        mostrarErro(document.getElementById(id), "");
    });
});

document.querySelectorAll('.menu a').forEach(link => {
    link.addEventListener('click', () => document.querySelector('.menu').open = false);
});
