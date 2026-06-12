function isLogged(){
    const logado = localStorage.getItem('logado');
    if(logado){
        const botao = document.querySelector('.botao-login');

    

        const carrinho = document.createElement('img');
        
        carrinho.src = "img/icon/cart-shopping-sharp-solid-full.svg";
        carrinho.alt = 'Carrinho de compras';

        botao.replaceWith(carrinho);

        carrinho.classList.add('carrinho-logo');
        carrinho.classList.add('botao-login');


        const link = document.createElement('a');
        link.href = "/loja.html"

        carrinho.parentNode.insertBefore(link, carrinho);
        link.append(carrinho);

        
        

    }
}
isLogged();