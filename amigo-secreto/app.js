// Lista onde vamos guardar os nomes digitados
let amigos = [];

// Essa função é chamada quando clicamos no botão "Adicionar"
function adicionarAmigo() {
    // Pega o input digitado
    const input = document.getElementById("amigo");
    const nome = input.value.trim(); // remove espaços em branco do início e fim

    // Validação: se o campo estiver vazio, mostramos um alerta
    if (nome === "") {
        alert("Por favor, digite um nome antes de adicionar.");
        return;
    }

    // Converte o nome para letras minúsculas para comparação
    const nomeLower = nome.toLowerCase();

    // Verifica se o nome (ignorando maiúsculas/minúsculas) já está na lista
    const nomeJaExiste = amigos.some(n => n.toLowerCase() === nomeLower);

    if (nomeJaExiste) {
        alert("Esse nome já foi adicionado.");
        return;
    }

    // Se passou na validação, adiciona o nome original na lista
    amigos.push(nome);

    // Atualiza a lista visual na tela
    atualizarLista();

    // Limpa o campo e foca de novo pra digitar o próximo
    input.value = "";
    input.focus();
}

// Atualiza a lista de nomes na <ul id="listaAmigos">
function atualizarLista() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = ""; // Limpa a lista antes de montar de novo

    // Para cada nome no array, cria um <li> e coloca na lista
    amigos.forEach((nome) => {
        const li = document.createElement("li");
        li.textContent = nome;
        lista.appendChild(li);
    });
}

// Função chamada quando clicamos no botão "Sortear amigo"
function sortearAmigo() {
    const resultado = document.getElementById("resultado");

    // Se não houver mais nomes, mostramos a mensagem final
    if (amigos.length === 0) {
        resultado.innerHTML = "<li>Todos os amigos já foram sorteados!</li>";
        return;
    }

    // Gera um número aleatório entre 0 e o último índice da lista
    const indice = Math.floor(Math.random() * amigos.length);

    // Pega o nome sorteado
    const nomeSorteado = amigos[indice];

    // Remove esse nome da lista pra não ser sorteado de novo
    amigos.splice(indice, 1);

    // Mostra o resultado na tela (na <ul id="resultado">)
    resultado.innerHTML = `<li>Sorteado: ${nomeSorteado}</li>`;

    // Atualiza a lista visual removendo o nome sorteado
    atualizarLista();
}

function limparTudo() {
    // Limpa o array de nomes
    amigos = [];

    // Limpa a lista de nomes da tela
    document.getElementById("listaAmigos").innerHTML = "";

    // Limpa o resultado do sorteio
    document.getElementById("resultado").innerHTML = "";

    // Foca no input novamente
    document.getElementById("amigo").focus();
}

