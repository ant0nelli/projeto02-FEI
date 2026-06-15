function isLogged() {
    const logado = localStorage.getItem('logado');
    if (logado) {

        const login = document.querySelector('.botao-login');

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


