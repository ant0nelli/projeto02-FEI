function isLogged() {
    const logado = localStorage.getItem('logado');
    if (logado) {

        const login = document.getElementById('botao-login');

        const logout = document.createElement('button');
        logout.id = 'botao-logout';
        logout.innerText = 'Logout';


        logout.addEventListener('click', function(){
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
        <img src="${produto.imagem}" alt="${produto.nome}" class="produto-img">
        <h3>${produto.nome}</h3>
        <p class="produto-descricao">${produto.descricao}</p>
        <p class="produto-preco">R$ ${produto.preco.toFixed(2)}</p>
        <button>Comprar</button>
        <button>Adicionar ao carrinho</button>
    `;

    return card;
}

document.addEventListener("DOMContentLoaded", function () {
    const container = document.getElementById('produtos');
    produtos.forEach(produto => {
        container.appendChild(criarCardProduto(produto));
    });
});

