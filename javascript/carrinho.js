 const botaoremoverproduto = document.getElementsByClassName("lixeiras")
 console.log(botaoremoverproduto)
 for (let i = 0; i < botaoremoverproduto.length; i++) {
    botaoremoverproduto[i].addEventListener("click", function(event) {
        event.target.parentElement.parentElement.remove()
    })
 }