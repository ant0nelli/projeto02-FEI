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
        if (!isLogged()) return;

        const idCliente = localStorage.getItem('idCliente');


        const comprasSalvas = JSON.parse(localStorage.getItem('compras')) || [];
        const todasCompras = [...compras, ...comprasSalvas];


        const novaCompra = { id: 'CP' + String(todasCompras.length + 1).padStart(3, '0'), cliente: idCliente, produto: [produto.id], quantidade: [1], valor: produto.preco, data: new Date().toLocaleDateString('pt-BR') }
        console.log(produto);

        comprasSalvas.push(novaCompra);
        localStorage.setItem('compras', JSON.stringify(comprasSalvas));

        alert('Parabéns pela compra!');





    });

    document.getElementById('btn-add-carrinho').addEventListener('click', function () {
        //Se estiver logado vai adicionar o produto ao carrinho e abrir o menu lateral do carrinho
        if (!isLogged()) return false;
        adicionarAoCarrinho(produto);
        abrirCarrinho();
    });

} else {
    document.querySelector('.produto-detalhe').innerHTML = '<p>Produto não encontrado.</p>';
}


//=============Funções================

//Função para adicionar produto ao carrinho
function adicionarAoCarrinho(produto) {

    //Verifica se está logado
    if (!isLogged()) return;

    const idCliente = localStorage.getItem('idCliente');

    //Chave para poder associar cada cliente com seu carrinho
    const chaveCarrinho = `carrinho_${idCliente}`;

    //Procura se já tem algo no carrinho do cliente
    const carrinhoAtual = JSON.parse(localStorage.getItem(chaveCarrinho)) || [];

    //Vê se o produto já existe no carrinho do cliente
    const produtoExistente = carrinhoAtual.find(p => p.produto === produto.id);


    if (produtoExistente) {
        produtoExistente.quantidade += 1;
    } else {
        carrinhoAtual.push({ produto: produto.id, quantidade: 1, valor: produto.preco });
    }


    localStorage.setItem(chaveCarrinho, JSON.stringify(carrinhoAtual));

    alert('Produto ' + produto.nome + ' adicionado com sucesso ao carrinho.')

}



function isLogged() {
    const logado = localStorage.getItem('logado');
    if (!logado) {
        alert("É necessário estar logado para realizar acções de compra.")
        window.location.href = 'login.html';
        return false;
    } return true;
}



function abrirCarrinho() {
    //Buscar informações úteis
    const idCliente = localStorage.getItem('idCliente');
    const chaveCarrinho = `carrinho_${idCliente}`;
    const carrinhoAtual = JSON.parse(localStorage.getItem(chaveCarrinho)) || [];

    //Impedir duplicar
    const menuExistente = document.querySelector('.menu-lateral');
    if (menuExistente) menuExistente.remove();

    //Criar o menu lateral
    const menuLateral = document.createElement('article');
    menuLateral.classList.add('menu-lateral');

    //Adicionar título
    const tituloMenuLateral = document.createElement('h2');
    tituloMenuLateral.textContent = 'Carrinho';
    menuLateral.appendChild(tituloMenuLateral);

    //Adicionar div
    const listaContainer = document.createElement('div');
    listaContainer.classList.add('carrinho-lista');

    let valorTotal = 0;

    //Montar os cards
    carrinhoAtual.forEach(item => {
        const produtoInfo = produtos.find(p => p.id === item.produto);
        if (!produtoInfo) return;

        valorTotal += item.valor * item.quantidade;

        const card = criarCardProduto(item, produtoInfo);
        listaContainer.appendChild(card);
    })

    menuLateral.appendChild(listaContainer);

    //Valor total
    const totalEl = document.createElement('p');
    totalEl.textContent = `Total: R$ ${valorTotal.toFixed(2)}`;
    menuLateral.appendChild(totalEl);

    //Botão Finalizar Compra
    const finalizarCompra = document.createElement('button');
    finalizarCompra.textContent = 'Finalizar Compra';
    finalizarCompra.addEventListener('click', finalizarCompraCarrinho);
    menuLateral.appendChild(finalizarCompra);

    //Botaõ Fechar carrinho
    const fecharCarrinho = document.createElement('button');
    fecharCarrinho.textContent = 'Fechar';
    fecharCarrinho.addEventListener('click', function () {
        menuLateral.remove();
    });
    menuLateral.appendChild(fecharCarrinho);

    document.body.appendChild(menuLateral);
}


function criarCardProduto(item, produtoInfo) {
    const card = document.createElement('div');
    card.className = 'carrinho-card';

    card.innerHTML = `
        <img src="${produtoInfo.imagem}" alt="disco ${produtoInfo.nome}" class="carrinho-img">
        <div class="carrinho-info">
            <p class="carrinho-nome">${produtoInfo.nome}</p>
            <p class="carrinho-preco">R$ ${item.valor.toFixed(2)}</p>
            <div class="carrinho-quantidade">
                <button class="btn-diminuir">-</button>
                <span class="quantidade-atual">${item.quantidade}</span>
                <button class="btn-aumentar">+</button>
            </div>
            <button class="btn-remover">Remover</button>
        </div>
    `;

    card.querySelector('.btn-aumentar').addEventListener('click', function () {
        alterarQuantidade(item.produto, 1);
    });

    card.querySelector('.btn-diminuir').addEventListener('click', function () {
        alterarQuantidade(item.produto, -1);
    });

    card.querySelector('.btn-remover').addEventListener('click', function () {
        removerDoCarrinho(item.produto);
    });

    return card;

}

function alterarQuantidade(idProduto, valor) {
    const idCliente = localStorage.getItem('idCliente');
    const chaveCarrinho = `carrinho_${idCliente}`;
    let carrinhoAtual = JSON.parse(localStorage.getItem(chaveCarrinho)) || [];

    //Procurar o item correto
    const item = carrinhoAtual.find(p => p.produto === idProduto);
    if (!item) return;

    //Adicionar ou remover o valor
    item.quantidade += valor;

    //Verifica se o usuário diminuir até ficar 0 ou negativo para remover o item do carrinho
    if (item.quantidade <= 0) {
        carrinhoAtual = carrinhoAtual.filter(p => p.produto !== idProduto);
    }

    localStorage.setItem(chaveCarrinho, JSON.stringify(carrinhoAtual));
    abrirCarrinho();

}

function removerDoCarrinho(idProduto) {
    const idCliente = localStorage.getItem('idCliente');
    const chaveCarrinho = `carrinho_${idCliente}`;
    let carrinhoAtual = JSON.parse(localStorage.getItem(chaveCarrinho)) || [];

    carrinhoAtual = carrinhoAtual.filter(p => p.produto !== idProduto);


    localStorage.setItem(chaveCarrinho, JSON.stringify(carrinhoAtual));
    abrirCarrinho();
}

function finalizarCompraCarrinho() {
    const idCliente = localStorage.getItem('idCliente');
    const chaveCarrinho = `carrinho_${idCliente}`;
    let carrinhoAtual = JSON.parse(localStorage.getItem(chaveCarrinho)) || [];

    if (carrinhoAtual.length === 0) {
        alert('Seu carrinho está vazio.');
        return;
    }

    const comprasSalvas = JSON.parse(localStorage.getItem('compras')) || [];
    const todasCompras = [...compras, ...comprasSalvas];

    const idsProdutos = carrinhoAtual.map(item => item.produto);
    const quantidades = carrinhoAtual.map(item => item.quantidade);
    const valorTotal = carrinhoAtual.reduce((total, item) => total + (item.valor * item.quantidade), 0);

    const novaCompra = {
        id: 'CP' + String(todasCompras.length + 1).padStart(3, '0'),
        cliente: idCliente,
        produto: idsProdutos,
        quantidade: quantidades,
        valor: valorTotal,
        data: new Date().toLocaleDateString('pt-BR')
    };

    comprasSalvas.push(novaCompra);
    localStorage.setItem('compras', JSON.stringify(comprasSalvas));

    // Limpa o carrinho
    localStorage.removeItem(chaveCarrinho);

    alert('Parabéns pela compra!');

    // Fecha o menu lateral
    const menuLateral = document.querySelector('.menu-lateral');
    if (menuLateral) menuLateral.remove();



}