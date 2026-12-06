const btnMenos = document.getElementById('btn-menos');
const btnMais = document.getElementById('btn-mais');
const inputQuantidade = document.getElementById('input-quantidade');

if (btnMenos && btnMais && inputQuantidade) {
    // Botão de diminuir (-) se clicar diminiu o valor
    
    btnMenos.addEventListener('click', () => {
        let valorAtual = parseInt(inputQuantidade.value);
        // Garante que o valor nunca desce abaixo de 1
        if (valorAtual > 1) {
            inputQuantidade.value = valorAtual - 1;
        }
    });

    // Botão de aumentar (+) se clicar aumenta o valor

    btnMais.addEventListener('click', () => {
        let valorAtual = parseInt(inputQuantidade.value);
        inputQuantidade.value = valorAtual + 1;
    });
}