/*Clicar no icone de carrinho e fazer ele ir pro carrinho*/
document.addEventListener("DOMContentLoaded", function() {

    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    const produtosCarrinho = document.querySelector(".quadrado");

    let subtotal = 0;

    const valoresResumo = document.querySelectorAll(".resumo");

    produtosCarrinho.innerHTML = "";

    for (let i = 0; i < carrinho.length; i++) {

        const produto = carrinho[i];

        const totalProduto = produto.preco * produto.quantidade;

        subtotal += totalProduto;

        const novoproduto = document.createElement("article");

        novoproduto.classList.add("retangulo");

    novoproduto.innerHTML = ` <img class="imgs" src="${produto.imagem}"
    alt="${produto.nome}">
            <h3>${produto.nome}</h3>

            <p>R$ ${produto.preco.toFixed(2).replace(".",",")}</p>

            <p>Quantidade: ${produto.quantidade}</p>

            <button class="lixeiras" type="button">

                <img src="icons/lixeira.svg" alt="Remover produto">
            </button> 
        `;
    produtosCarrinho.appendChild(novoproduto);

    novoproduto.querySelector(".lixeiras").addEventListener("click", function() {
       
        carrinho.splice(i, 1);

    localStorage.setItem("carrinho", JSON.stringify(carrinho));

            location.reload();

    });

    }

    const entrega = 15;
    const total = subtotal + entrega;

valoresResumo[0].children[1].textContent = "R$ " + subtotal.toFixed(2).replace(".",",")
valoresResumo[1].children[1].textContent = "R$ " + total.toFixed(2).replace(".",",");
valoresResumo[2].children[1].textContent = "R$ " + total.toFixed(2).replace(".",",");

});