function isLogged() {
    const logado = localStorage.getItem('logado');
    if (logado) {

        const login = document.getElementById('botao-login');

        const logout = document.createElement('button');
        logout.id = 'botao-logout';
        logout.innerText = 'Logout';


        logout.addEventListener('click', function () {
            localStorage.removeItem('logado');
            localStorage.removeItem('admin');
            window.location.href = 'index.html';
        });

        login.replaceWith(logout);

    }
}
document.addEventListener("DOMContentLoaded", isLogged);




function criarCardProduto(produto) {
    const card = document.createElement('div');
    card.className = 'produto-card';

card.innerHTML = `
    <img src="${produto.imagem}" alt="disco ${produto.nome}" class="produto-img">
    <div class="produto-overlay">
        <div class="produto-overlay-topo">
            <p class="produto-nome">${produto.nome}</p>
            <p class="produto-info"><span class="produto-genero">${produto.genero}</span> - <span class="produto-lancamento">${produto.lancamento}</span></p>
        </div>
        <p class="produto-descricao">${produto.descricao}</p>
    </div>
`;


  //  card.querySelector('button').addEventListener('click', function () {
   //    const logado = localStorage.getItem('logado');
   //    if (!logado) {
   //        alert("É necessário estar logado para fazer uma compra.")
   //        window.location.href = 'login.html';
   //    } else {

   //        const idCliente = localStorage.getItem('idCliente');


   //        const comprasSalvas = JSON.parse(localStorage.getItem('compras')) || [];
   //        const todasCompras = [...compras, ...comprasSalvas];


   //        const novaCompra = {id: 'CP' + String(todasCompras.length + 1).padStart(3, '0'), cliente: idCliente, produto: produto.id, quantidade: 1, valor: produto.preco, data: new Date().toLocaleDateString('pt-BR')}
   //        console.log(produto);

   //        comprasSalvas.push(novaCompra);
   //        localStorage.setItem('compras', JSON.stringify(comprasSalvas));


   //        alert('Compra do produto ' + produto.nome + ' realizada com sucesso!');

   //    }

  //  });

    card.addEventListener('click', function () { //redireciona para a página do produto passando as infos
        window.location.href = `produto.html?id=${produto.id}`;
    });



    return card;
}



document.addEventListener("DOMContentLoaded", function () {
    const container = document.getElementById('produtos');
    produtos.forEach(produto => {
        container.appendChild(criarCardProduto(produto));
    });
});


