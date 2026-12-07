/*Clicar no icone de carrinho e fazer ele ir pro carrinho*/
document.addEventListener("DOMContentLoaded", function() {

    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
    // seleciona o elemento HTML que contem os produtos do carrinho

    const produtosCarrinho = document.querySelector(".quadrado");
    // cria uma variavel para armazenar a soma dos preços dos produtos
    let subtotal = 0;
//Pega tudo que tem a classe resumo e mostra o valor dos pedidos
    const valoresResumo = document.querySelectorAll(".resumo");
// tira os que ja estavam no html, imitando o wireframe.
    produtosCarrinho.innerHTML = "";
//Percorre o array do carrinho para exibir o produto na pag
    for (let i = 0; i < carrinho.length; i++) {
// guarda o produto atual na posiçao i do array
        const produto = carrinho[i];
//calcula o preço total do produto, multiplicando pela quantidade
        const totalProduto = produto.preco * produto.quantidade;
//coloca o valor do produto no subtotal
        subtotal += totalProduto;
//cria um novo elemento html para representar o produto
        const novoproduto = document.createElement("article");
// coloca a class retangulo para aplicar o css
        novoproduto.classList.add("retangulo");
        //coloca no elemento novo as info do produto e coloca os valores da variaveis no texto do html

    novoproduto.innerHTML = ` <img class="imgs" src="${produto.imagem}"
    alt="${produto.nome}">
            <h3>${produto.nome}</h3>

            <p>R$ ${produto.preco.toFixed(2).replace(".",",")}</p>

            <p>Quantidade: ${produto.quantidade}</p>

            <button class="lixeiras" type="button">

                <img src="icons/lixeira.svg" alt="Remover produto">
            </button> 
        `;
        //adiciona o produto no carrinho
    produtosCarrinho.appendChild(novoproduto);

    //botao de remover, com o evento de click

    novoproduto.querySelector(".lixeiras").addEventListener("click", function() {
       
        carrinho.splice(i, 1);

    localStorage.setItem("carrinho", JSON.stringify(carrinho));
// recarrega a pagina
            location.reload();

    });

    }
// valor fixo da taxa de entrega
    const entrega = 15;
    //soma tudo
    const total = subtotal + entrega;
//exibe o subtotal com duas casa decimais e virgula
valoresResumo[0].children[1].textContent = "R$ " + subtotal.toFixed(2).replace(".",",")
//mostra o valor total no segundo elemento selecionado
valoresResumo[1].children[1].textContent = "R$ " + entrega.toFixed(2).replace(".",",");
// mostra o valor total
valoresResumo[2].children[1].textContent = "R$ " + total.toFixed(2).replace(".",",");

});