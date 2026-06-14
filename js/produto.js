// Lê o parâmetro
const params = new URLSearchParams(window.location.search);
const idProduto = params.get('id');

// Busca o produto pelo id (dados)
const produto = produtos.find(p => p.id === idProduto);

if (produto) {
    document.getElementById('produto-img').src = produto.imagem;
    document.getElementById('produto-img').alt = `disco ${produto.nome}`;
    document.getElementById('produto-nome').textContent = produto.nome;
    document.getElementById('produto-genero-lancamento').textContent = `${produto.genero} - ${produto.lancamento}`;
    document.getElementById('produto-preco').textContent = `R$ ${produto.preco.toFixed(2)}`;
    document.getElementById('produto-descricao').textContent = produto.descricao;

    document.getElementById('btn-comprar').addEventListener('click', function () { // cliente comprou direto
        alert('Parabéns pela compra!');
    });

    document.getElementById('btn-add-carrinho').addEventListener('click', function () {
        adicionarAoCarrinho(produto);
        abrirCarrinho();
    });

    document.getElementById('btn-comprar').addEventListener('click', function () {
        // mesma lógica de compra direta que já existe no loja.js
    });
} else {
    document.querySelector('.produto-detalhe').innerHTML = '<p>Produto não encontrado.</p>';
}