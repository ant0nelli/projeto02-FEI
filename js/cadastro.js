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

    const nome = document.getElementById('user-nome').value.trim();
    const cpf = document.getElementById('user-cpf').value.trim();
    const email = document.getElementById('user-email').value.trim();
    const senha = document.getElementById('user-password').value;

    // Busca usuários já salvos no localStorage + os do dados.js
    const usuariosSalvos = JSON.parse(localStorage.getItem('usuarios')) || [];
    const todosUsuarios = [...usuarios, ...usuariosSalvos];

    // Valida se email ou CPF já estão cadastrados
    const emailExiste = todosUsuarios.find(u => u.email === email);
    const cpfExiste = todosUsuarios.find(u => u.cpf === cpf);

    if (emailExiste) { alert('Este e-mail já está cadastrado.'); return; }
    if (cpfExiste) { alert('Este CPF já está cadastrado.'); return; }

    //Valida se os dados estão preenchidos de forma correta
    if (!(cpf.length === 11)) {
        alert('Por favor, digite apenas os 11 números do CPF, sem pontos ou traço.');
        return false;
    }

    if (!email) {
        alert('Por favor, insira um email.');
        return false;
    }

    if (!nome) {
        alert('Por favor, insira um nome. ');
        return false;
    } else if (!validarNome(nome)) {
        alert('Por favor, insira o seu nome completo e sem números');
        return false;
    }

    if (!senha) {
        alert('Por favor, insira uma senha. ');
        return false;
    }

    // Gera o próximo ID no formato CL016, CL017...
    const novoId = 'CL' + String(todosUsuarios.length + 1).padStart(3, '0');

    const novoUsuario = {
        id: novoId,
        nome: nome,
        cpf: cpf,
        email: email,
        senha: senha,
        admin: false
    };

    usuariosSalvos.push(novoUsuario);
    localStorage.setItem('usuarios', JSON.stringify(usuariosSalvos));

    //Já loga na conta criada automaticamente
    localStorage.setItem('logado', true);
    localStorage.setItem('idCliente', novoUsuario.id);


    alert('Cadastro realizado com sucesso!');
    window.location.href = 'login.html';
});

function validarNome(nome) {
    // Regex para permitir letras acentuadas, apóstrofos e espaços
    const regexNome = /^[A-Za-záàâãéèêíïóôõöúüçñÁÀÂÃÉÈÍÏÓÔÕÖÚÜÇÑ' ]+$/;

    // Remove espaços extras nas pontas
    const nomeLimpo = nome.trim();


    //Se não tiver o necessário retorna falso
    if (!regexNome.test(nomeLimpo) || !nomeLimpo.includes(' ')) {
        return false;
    }

    //Capitaliza e retorna o nome
    return nomeLimpo
        .toLowerCase()
        .split(/\s+/)
        .map(palavra => palavra.charAt(0).toUpperCase() + palavra.slice(1))
        .join(' ');
}

