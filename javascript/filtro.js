const btnAplicarFiltros = document.getElementById('btn-aplicar-filtros');

if (btnAplicarFiltros) {
    btnAplicarFiltros.addEventListener('click', () => {

        // Pega todos os tipos selecionados

        const tiposSelecionados = Array.from(document.querySelectorAll('.filtro-tipo:checked'))
            .map(input => input.value);

        // Pega todas as cores selecionadas

        const coresSelecionadas = Array.from(document.querySelectorAll('.filtro-cor:checked'))
            .map(input => input.value);

        // Pega os valores de preço mínimo e máximo

        const precoMin = parseFloat(document.getElementById('preco-min').value) || 0;
        const precoMax = parseFloat(document.getElementById('preco-max').value) || Infinity;

        // Filtrar os cartões de produtos

        const produtos = document.querySelectorAll('.card-loja');

        produtos.forEach(produto => {
            const tipoProduto = produto.getAttribute('data-tipo');
            const corProduto = produto.getAttribute('data-cor');
            const precoProduto = parseFloat(produto.getAttribute('data-preco'));

            // Verificar se atende aos critérios

            const passaTipo = tiposSelecionados.length === 0 || tiposSelecionados.includes(tipoProduto);
            const passaCor = coresSelecionadas.length === 0 || coresSelecionadas.includes(corProduto);
            const passaPreco = precoProduto >= precoMin && precoProduto <= precoMax;

            // Se cumprir todas as condições, mostra; senão, esconde
            
            if (passaTipo && passaCor && passaPreco) {
                produto.style.display = '';
            } else {
                produto.style.display = 'none';
            }
        });
    });
}