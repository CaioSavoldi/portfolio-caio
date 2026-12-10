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

// Crie seu formulário em https://formspree.io e cole a URL dele aqui.
const FORM_ENDPOINT = "https://formspree.io/f/mbgygrnp";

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

function limparErros() {
    ["nome", "email", "mensagem"].forEach((id) => {
        mostrarErro(document.getElementById(id), "");
    });
}

formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    retorno.textContent = "";

    if (!validar()) return;

    if (FORM_ENDPOINT.includes("SEU_ID")) {
        retorno.textContent = "Formulário ainda não configurado: troque SEU_ID em script.js.";
        return;
    }

    const botao = formulario.querySelector('button[type="submit"]');
    botao.disabled = true;
    botao.textContent = "Enviando...";

    try {
        const resposta = await fetch(FORM_ENDPOINT, {
            method: "POST",
            body: new FormData(formulario),
            headers: { Accept: "application/json" },
        });

        if (!resposta.ok) throw new Error("Falha no envio");

        formulario.reset();
        limparErros();
        retorno.textContent = "Mensagem enviada com sucesso! Obrigado pelo contato.";
    } catch (erro) {
        retorno.textContent = "Não foi possível enviar agora. Tente de novo ou fale comigo pelo GitHub.";
    } finally {
        botao.disabled = false;
        botao.textContent = "Enviar";
    }
});

formulario.addEventListener("reset", () => {
    retorno.textContent = "";
    limparErros();
});

document.querySelectorAll('.menu a').forEach(link => {
    link.addEventListener('click', () => document.querySelector('.menu').open = false);
});
