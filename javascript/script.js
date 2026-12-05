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