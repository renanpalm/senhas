const campoSenha = document.getElementById("senha");
const tamanho = document.getElementById("tamanho");
const valorTamanho = document.getElementById("valorTamanho");

const maiusculas = document.getElementById("maiusculas");
const minusculas = document.getElementById("minusculas");
const numeros = document.getElementById("numeros");
const simbolos = document.getElementById("simbolos");

const botaoGerar = document.getElementById("gerar");
const botaoCopiar = document.getElementById("copiar");

const textoForca = document.getElementById("textoForca");
const barraForca = document.getElementById("barraForca");

const mensagem = document.getElementById("mensagem");


const caracteres = {
    maiusculas: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    minusculas: "abcdefghijklmnopqrstuvwxyz",
    numeros: "0123456789",
    simbolos: "!@#$%&*()_+-=[]{}<>?"
};


tamanho.addEventListener("input", () => {
    valorTamanho.textContent = tamanho.value;
});


function gerarSenha() {

    let caracteresDisponiveis = "";

    if (maiusculas.checked) {
        caracteresDisponiveis += caracteres.maiusculas;
    }

    if (minusculas.checked) {
        caracteresDisponiveis += caracteres.minusculas;
    }

    if (numeros.checked) {
        caracteresDisponiveis += caracteres.numeros;
    }

    if (simbolos.checked) {
        caracteresDisponiveis += caracteres.simbolos;
    }


    if (caracteresDisponiveis.length === 0) {

        alert("Selecione pelo menos uma opção!");

        return;
    }


    let senha = "";

    for (let i = 0; i < tamanho.value; i++) {

        const indice = Math.floor(
            Math.random() * caracteresDisponiveis.length
        );

        senha += caracteresDisponiveis[indice];
    }


    campoSenha.value = senha;

    verificarForca(senha);
}


function verificarForca(senha) {

    let pontos = 0;


    if (senha.length >= 8) {
        pontos++;
    }

    if (senha.length >= 12) {
        pontos++;
    }

    if (/[A-Z]/.test(senha)) {
        pontos++;
    }

    if (/[a-z]/.test(senha)) {
        pontos++;
    }

    if (/[0-9]/.test(senha)) {
        pontos++;
    }

    if (/[^A-Za-z0-9]/.test(senha)) {
        pontos++;
    }


    if (pontos <= 2) {

        textoForca.textContent = "Fraca";
        textoForca.style.color = "#ff4757";

        barraForca.style.width = "25%";
        barraForca.style.background = "#ff4757";

    } else if (pontos <= 4) {

        textoForca.textContent = "Média";
        textoForca.style.color = "#ffa502";

        barraForca.style.width = "60%";
        barraForca.style.background = "#ffa502";

    } else {

        textoForca.textContent = "Forte";
        textoForca.style.color = "#2ed573";

        barraForca.style.width = "100%";
        barraForca.style.background = "#2ed573";
    }
}


botaoGerar.addEventListener("click", gerarSenha);


botaoCopiar.addEventListener("click", async () => {

    if (campoSenha.value === "") {

        alert("Gere uma senha primeiro!");

        return;
    }


    try {

        await navigator.clipboard.writeText(campoSenha.value);

        mensagem.classList.add("mostrar");

        setTimeout(() => {
            mensagem.classList.remove("mostrar");
        }, 2000);

    } catch (erro) {

        alert("Não foi possível copiar a senha.");
    }
});


gerarSenha();
