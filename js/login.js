


//Formulário de Login
const form = document.getElementById('form-login');
form.addEventListener('submit', function (event) {
    event.preventDefault();

    const email = document.getElementById('user-email').value
    const password = document.getElementById('user-password').value


    const usuariosSalvos = JSON.parse(localStorage.getItem('usuarios')) || [];
    const todosUsuarios  = [...usuarios, ...usuariosSalvos];
    const loginValido    = todosUsuarios.find(u => u.email === email && u.senha === password);
    if (loginValido) {
        localStorage.setItem('logado', true);
        localStorage.setItem('idCliente', loginValido.id )
        if(loginValido.admin === true){
            localStorage.setItem('admin', true);
        }
        
        window.location.href = "index.html"
    } else {
        alert("Login inválido")
    }
    
})


function isLogged(){
    const logado = localStorage.getItem('logado');
    if(logado){
        window.location.href = "index.html";
    }
}
document.addEventListener("DOMContentLoaded", isLogged);
