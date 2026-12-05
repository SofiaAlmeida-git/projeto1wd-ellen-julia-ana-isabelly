let produtos = JSON.parse(localStorage.getItem("carrinho")) || []; // Recupera os produtos do carrinho


// Seleciona os elementos do HTML
const listaProdutos = document.getElementById("lista-produtos");

const subtotalElemento = document.getElementById("subtotal");

const entregaElemento = document.getElementById("valor-entrega");

const totalElemento = document.getElementById("total");

const formulario = document.getElementById("form-finalizar");

const mensagem = document.getElementById("mensagem-final");


let valorEntrega = 15; // Valor inicial da entrega

function formatarMoeda(valor) {      // Função para mostrar os valores em reais
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function mostrarProdutos() { // Função para mostrar os produtos
    listaProdutos.innerHTML = ""; // Limpa a lista antes de mostrar
    let subtotal = 0; // Começa o subtotal em zero

    for (let i = 0; i < produtos.length; i++) { // Percorre todos os produtos
        let produto = produtos[i];

        let quantidade = Number(produto.quantidade) || 1; // Recupera quantidade e preço
        let preco = Number(produto.preco);

        let totalProduto = preco * quantidade; // Calcula o valor do produto

        subtotal = subtotal + totalProduto; // Soma ao subtotal

        let item = document.createElement("div"); // Cria um elemento para o produto
        item.classList.add("produto");

        // Mostra as informações
        let nome = document.createElement("h3");
        nome.textContent = produto.nome;

        let quantidadeTexto = document.createElement("p");
        quantidadeTexto.textContent = "Quantidade: " + quantidade;

        let precoTexto = document.createElement("p");
        precoTexto.textContent = "Valor: " + formatarMoeda(totalProduto);

        item.appendChild(nome);
        item.appendChild(quantidadeTexto);
        item.appendChild(precoTexto);

        listaProdutos.appendChild(item);
    }
    let total = subtotal + valorEntrega; // Calcula o total

    // Atualiza os valores na página
    subtotalElemento.textContent = formatarMoeda(subtotal);

    entregaElemento.textContent = formatarMoeda(valorEntrega);

    totalElemento.textContent = formatarMoeda(total);
}

const opcoesEntrega = document.querySelectorAll('input[name="entrega"]'); // Verifica a forma de entrega

for (let i = 0; i < opcoesEntrega.length; i++) {
    opcoesEntrega[i].addEventListener("change", function() {
        if (this.value === "retirada") {
            valorEntrega = 0;
        } else {
            valorEntrega = 15;
        }
        mostrarProdutos();
    });
}


// Executa o cálculo ao abrir a página
mostrarProdutos();

formulario.addEventListener("submit", function(event) {
    event.preventDefault();
    if (produtos.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }
    mensagem.hidden = false; // Mostra a confirmação
});

localStorage.setItem("carrinho", JSON.stringify(produtos));