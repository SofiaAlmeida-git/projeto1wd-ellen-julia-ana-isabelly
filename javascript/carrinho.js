 const botaoremoverproduto = document.getElementsByClassName("lixeiras") /*Botao de remover do carrinho*/
 console.log(botaoremoverproduto)
 for (let i = 0; i < botaoremoverproduto.length; i++) {
    botaoremoverproduto[i].addEventListener("click", function(event) {
        event.target.parentElement.parentElement.remove()
    })
 }

 /*Calculado

/*Clicar no icone de carrinho e fazer ele ir pro carrinho*/

