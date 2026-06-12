function criarProduto(produto){
    const card = document.createElement('div');
    card.className = 'produto-card';

    card.innerHTML = `
        <div class="produto-img">
            <img src="${produto.imagem}" alt="${produto.nome}" class="produto-img">
        </div>
        <div class="produto-info">
            <h3 class="produto-nome">${produto.nome}</h3>
            <p class= "produto-valor">${produto.valor}</p>
            <p class="produto-descricao">${produto.descricao}</p>
        </div>
    `;

    card.dataset.nomeProduto = produto.nome;
    
}



const tabuleiro = document.getElementById('tabuleiro');

produtos.forEach(function(produtoAtual) {
    const cardPronto = criarCard(produtoAtual);
    tabuleiro.appendChild(cardPronto);
});

