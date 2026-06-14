//Botão buscar cliente
document.getElementById('botao-buscar-clientes').addEventListener('click', buscarClientes);

function buscarClientes() {
    document.getElementById('espaco-tabela').style.display = 'none';
    event.preventDefault();




    const nomeCliente = document.getElementById('cliente-nome').value.trim().toLowerCase();
    const idCliente = document.getElementById('cliente-id').value.trim().toLowerCase();
    const emailCliente = document.getElementById('cliente-email').value.trim().toLowerCase();
    const cpfCliente = document.getElementById('cliente-cpf').value;


    const tabela = document.querySelector('.resultado-tabela');
    tabela.innerHTML = '';


    //Buscar tanto no array já criado anteriormente em dados.js como também nos usuários novos salvos no LocalStorage
    const usuariosSalvos = JSON.parse(localStorage.getItem('usuarios')) || [];
    const todosUsuarios = [...usuarios, ...usuariosSalvos];


    const resultado = todosUsuarios.filter(u => {
        if (nomeCliente && !u.nome.toLowerCase().includes(nomeCliente)) return false;
        if (idCliente && !u.id.toLowerCase().includes(idCliente)) return false;
        if (emailCliente && !u.email.toLowerCase().includes(emailCliente)) return false;
        if (cpfCliente && !u.cpf.includes(cpfCliente)) return false;

        return true;
    }
    );


    // Header
    const thead = document.createElement('thead');
    const trHead = document.createElement('tr');
    const thEmail = document.createElement('th');
    const thNome = document.createElement('th');
    const thCPF = document.createElement('th');
    const thID = document.createElement('th');


    thEmail.textContent = 'Email';
    thNome.textContent = 'Nome';
    thCPF.textContent = 'CPF';
    thID.textContent = 'ID';

    trHead.appendChild(thEmail);
    trHead.appendChild(thNome);
    trHead.appendChild(thCPF);
    trHead.appendChild(thID);
    thead.appendChild(trHead);
    tabela.appendChild(thead)

    resultado.forEach(usuario => {
        const tr = document.createElement('tr');
        const tdEmail = document.createElement('td');
        const tdNome = document.createElement('td');
        const tdCPF = document.createElement('td');
        const tdID = document.createElement('td');

        tdEmail.textContent = usuario.email;
        tdNome.textContent = usuario.nome;
        tdCPF.textContent = usuario.cpf;
        tdID.textContent = usuario.id;

        tr.appendChild(tdEmail);
        tr.appendChild(tdNome);
        tr.appendChild(tdCPF);
        tr.appendChild(tdID);
        tabela.appendChild(tr);

    });

}

function isAdmin() {
    const admin = localStorage.getItem('admin')
    if (!admin) {
        alert("É necessário estar conectado a uma conta de administrador para acessar o painel de relatório.")
        window.location.href = "index.html";
    }
}

document.addEventListener("DOMContentLoaded", isAdmin);

document.getElementById('logout').addEventListener('click', function () {
    localStorage.removeItem('logado');
    localStorage.removeItem('admin');
    window.location.href = "index.html"
});
