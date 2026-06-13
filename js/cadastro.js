// Se já está logado, manda para index
function isLogged() {
    if (localStorage.getItem('logado')) {
        window.location.href = 'index.html';
    }
}
document.addEventListener('DOMContentLoaded', isLogged);


// Formulário de cadastro
const form = document.getElementById('form-cadastro');
form.addEventListener('submit', function (event) {
    event.preventDefault();

    const nome  = document.getElementById('user-nome').value.trim();
    const cpf   = document.getElementById('user-cpf').value.trim();
    const email = document.getElementById('user-email').value.trim();
    const senha = document.getElementById('user-password').value;

    // Busca usuários já salvos no localStorage + os do dados.js
    const usuariosSalvos = JSON.parse(localStorage.getItem('usuarios')) || [];
    const todosUsuarios  = [...usuarios, ...usuariosSalvos];

    // Valida se email ou CPF já estão cadastrados
    const emailExiste = todosUsuarios.find(u => u.email === email);
    const cpfExiste   = todosUsuarios.find(u => u.cpf   === cpf);

    if (emailExiste) { alert('Este e-mail já está cadastrado.'); return; }
    if (cpfExiste)   { alert('Este CPF já está cadastrado.');   return; }

    // Gera o próximo ID no formato CL016, CL017...
    const novoId = 'CL' + String(todosUsuarios.length + 1).padStart(3, '0');

    const novoUsuario = {
        id:    novoId,
        nome:  nome,
        cpf:   cpf,
        email: email,
        senha: senha,
        admin: false
    };

    usuariosSalvos.push(novoUsuario);
    localStorage.setItem('usuarios', JSON.stringify(usuariosSalvos));

    alert('Cadastro realizado com sucesso! Seu ID é ' + novoId);
    window.location.href = 'login.html';
});