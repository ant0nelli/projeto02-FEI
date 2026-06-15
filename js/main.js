function isLogged() {
    const logado = localStorage.getItem('logado');
    if (logado) {
        const botao = document.querySelector('.botao-login');



        const carrinho = document.createElement('img');

        carrinho.src = "./assets/icon/cart-shopping-sharp-solid-full.svg";
        carrinho.alt = 'Carrinho de compras';

        botao.replaceWith(carrinho);

        carrinho.classList.add('carrinho-logo');
        carrinho.classList.add('botao-login');


        const link = document.createElement('a');
        link.href = "./loja.html"

        carrinho.parentNode.insertBefore(link, carrinho);
        link.append(carrinho);






        //Verificar se é admin para mostrar o botão do relatório
        if (localStorage.getItem('admin')) {
            const btnRelatorio = document.createElement('a');
            btnRelatorio.href = './relatorio.html';
            btnRelatorio.textContent = 'Relatórios'


            const menuVertical = document.querySelector('.menu-vertical');
            menuVertical.appendChild(btnRelatorio);
        }



        //Botão de Logout caso o usuário esteja logado
        const btnLogout = document.createElement('button');
        btnLogout.textContent = 'Logout';
        btnLogout.id = 'botao-logout';


        const menuVertical = document.querySelector('.menu-vertical');
        menuVertical.appendChild(btnLogout);

        document.getElementById('botao-logout').addEventListener('click', function () {
            localStorage.removeItem('logado');
            localStorage.removeItem('admin');
            window.location.href = "index.html"
        });

    }
}
document.addEventListener("DOMContentLoaded", isLogged);
