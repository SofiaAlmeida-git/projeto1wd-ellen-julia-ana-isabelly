let produtos = JSON.parse(localStorage.getItem("carrinho")) || []; // Recupera os produtos que estão salvos no carrinho

const listaProdutos = document.getElementById("lista-produtos"); // Seleciona os elementos do HTM
const subtotalElemento = document.getElementById("subtotal");
const entregaElemento = document.getElementById("valor-entrega");
const totalElemento = document.getElementById("total");

const formulario = document.getElementById("form-finalizar");
const mensagem = document.getElementById("mensagem-final");

let valorEntrega = 15; // Valor inicial da entrega

function formatarMoeda(valor) { // Função para formatar os valores em reais
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function mostrarProdutos() { // Função para mostrar os produtos e calcular os valores
    listaProdutos.innerHTML = "";
    let subtotal = 0;

    for (let i = 0; i < produtos.length; i++) { // Percorre os produtos do carrinho
        let produto = produtos[i];

        let quantidade = Number(produto.quantidade) || 1;
        let preco = Number(produto.preco) || 0;

        let totalProduto = preco * quantidade;
        subtotal = subtotal + totalProduto;

        let item = document.createElement("div"); // Cria o espaço para mostrar o produto
        item.classList.add("produto");

        let imagem = document.createElement("img");
        imagem.src = produto.imagem;
        imagem.alt = produto.nome;
        imagem.widht = 100;

        item.appendChild(imagem)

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

    subtotalElemento.textContent = formatarMoeda(subtotal); // Mostra os valores na página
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

mostrarProdutos(); // Executa os cálculos ao abrir a página

formulario.addEventListener("submit", function(event) { // Verifica quando o cliente finaliza o pedido
    event.preventDefault();

    // Verifica se existem produtos
    if (produtos.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }
    mensagem.hidden = false; // Mostra a mensagem de confirmação

});