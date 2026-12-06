//Barra de pesquisa

const btnlupa = document.getElementById('btnlupa');
const campobusca = document.getElementById('campobusca');

btnlupa.addEventListener('click', () => {
    campobusca.classList.toggle('ativo');

if (campobusca.classList.contains('ativo')) {
    campobusca.focus();
}
});

const produtos = document.querySelectorAll('.card-loja');

campobusca.addEventListener('input', () => {
    const termobuscado = campobusca.value.toLowerCase().trim();

    produtos.forEach(produto => {
        const textoproduto = produto.textContent.toLowerCase();

        if(textoproduto.includes(termobuscado)) {
            produto.style.display = '';
        } else {
            produto.style.display = 'none';
        }
    });
});

/* adicionar ao carrinho*/
const botoesAdicionar = document.querySelectorAll(".btn-carrinho")
for (let i = 0; i < botoesAdicionar.length; i++) {
    
    botoesAdicionar[i].addEventListener("click", function(event) {
        const card = event.target.closest(".card-loja");
         
        const nome = card.querySelector(".nome-item").textContent;

        const preco = Number(card.dataset.preco);

        const imagem = card.querySelector("img").getAttribute("src");

        let carrinho = JSON.parse(localStorage.getItem("carrinho"))  || [];

        let produtoExistente = carrinho.find(function(produto) {
            return produto.nome === nome;
        });

        if (produtoExistente) {
            produtoExistente.quantidade++;
        }
        else {carrinho.push({nome: nome, preco: preco, imagem: imagem, quantidade: 1});
    } localStorage.setItem("carrinho",JSON.stringify(carrinho));
        alert("Produto adicionado ao carrinho! ^^");

    });
}