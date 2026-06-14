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


        //Código para quando o botão de comprar for clicado verificar se o cliente está logado e caso esteja adicionar a compra no LocalStorage para poder ser buscada ao gerar o relatório
        const logado = localStorage.getItem('logado');
        if (!logado) {
            alert("É necessário estar logado para fazer uma compra.")
            window.location.href = 'login.html';
        } else {

            const idCliente = localStorage.getItem('idCliente');


            const comprasSalvas = JSON.parse(localStorage.getItem('compras')) || [];
            const todasCompras = [...compras, ...comprasSalvas];


            const novaCompra = { id: 'CP' + String(todasCompras.length + 1).padStart(3, '0'), cliente: idCliente, produto: produto.id, quantidade: 1, valor: produto.preco, data: new Date().toLocaleDateString('pt-BR') }
            console.log(produto);

            comprasSalvas.push(novaCompra);
            localStorage.setItem('compras', JSON.stringify(comprasSalvas));

            alert('Parabéns pela compra!');


        }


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