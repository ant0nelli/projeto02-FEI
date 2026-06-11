


//Formulário de Login
const form = document.getElementById('form-login');
form.addEventListener('submit', function (event) {
    event.preventDefault();

    const email = document.getElementById('user-email').value
    const password = document.getElementById('user-password').value


    const loginValido = usuarios.find(u => u.email === email && u.senha === password);
    if (loginValido) {
        window.location.href = "relatorio.html"
    } else {
        alert("Login inválido")
    }
})
