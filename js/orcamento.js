// Formulário de orçamento: monta a mensagem e abre o WhatsApp da WB3D
let form = document.getElementById("form_orcamento");
let campoIdeia = document.getElementById("ideia");
let contador = document.getElementById("contador_ideia");
let limite = 50;

// Conta as palavras de um texto
function contarPalavras(texto) {
    texto = texto.trim();
    if (texto == "") {
        return 0;
    }
    return texto.split(/\s+/).length;
}

// Atualiza o contador enquanto a pessoa digita
campoIdeia.addEventListener("input", function(){
    let total = contarPalavras(campoIdeia.value);
    if (total > limite) {
        contador.innerText = total + " de " + limite + " palavras: passou do limite";
        contador.classList.add("excedeu");
    } else {
        contador.innerText = total + " de " + limite + " palavras";
        contador.classList.remove("excedeu");
    }
})

// Ao enviar: confere o limite, monta a mensagem e abre o WhatsApp
form.addEventListener("submit", function(evento){
    evento.preventDefault();

    let nome = document.getElementById("nome").value.trim();
    let contato = document.getElementById("contato").value.trim();
    let tipo = document.getElementById("tipo").value;
    let quantidade = document.getElementById("quantidade").value;
    let ideia = campoIdeia.value.trim();

    if (contarPalavras(ideia) > limite) {
        alert("A descrição da ideia pode ter no máximo " + limite + " palavras.");
        campoIdeia.focus();
        return;
    }

    let mensagem = "Olá, me chamo " + nome + ". Gostaria de pedir um orçamento.";
    mensagem = mensagem + "\n" + "Tipo de peça: " + tipo;
    if (quantidade != "") {
        mensagem = mensagem + "\n" + "Quantidade de peças: " + quantidade;
    }
    if (ideia != "") {
        mensagem = mensagem + "\n" + "Minha ideia: " + ideia;
    }
    mensagem = mensagem + "\n" + "Telefone para contato: " + contato;

    let link = "https://wa.me/5511954197316?text=" + encodeURIComponent(mensagem);
    window.open(link, "_blank");

    form.reset();
    contador.innerText = "0 de " + limite + " palavras";
    contador.classList.remove("excedeu");
})