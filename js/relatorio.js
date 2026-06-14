//Lista de clientes cadastrados
document.getElementById('buscar-clientes-cadastrados').addEventListener('click', listarClientes);


function listarClientes() {
    document.getElementById('espaco-tabela').style.display = 'none';
    const tabela = document.querySelector('.resultado-tabela');
    tabela.innerHTML = ''; 

    const usuariosSalvos = JSON.parse(localStorage.getItem('usuarios')) || [];
    const todosUsuarios = [...usuarios, ...usuariosSalvos]; 

    console.log(todosUsuarios);
    

    // Criar o cabeçalho
    const thead = document.createElement('thead');
    const trHead = document.createElement('tr');

    const thEmail = document.createElement('th');
    thEmail.textContent = 'Email';

    const thNome = document.createElement('th');
    thNome.textContent = 'Nome';

    const thID = document.createElement('th');
    thID.textContent = 'ID';

    const thCPF = document.createElement('th')
    thCPF.textContent = 'CPF';


    trHead.appendChild(thEmail);
    trHead.appendChild(thNome);
    trHead.appendChild(thID);
    trHead.appendChild(thCPF);
    thead.appendChild(trHead);
    tabela.appendChild(thead);


    
    todosUsuarios.forEach(usuario => {
        const tr = document.createElement('tr');

        const tdEmail = document.createElement('td');
        tdEmail.textContent = usuario.email;

        const tdNome = document.createElement('td');
        tdNome.textContent = usuario.nome;


        const tdID = document.createElement('td');
        tdID.textContent = usuario.id;

        const tdCPF = document.createElement('td')
        tdCPF.textContent = usuario.cpf;

        tr.appendChild(tdEmail);
        tr.appendChild(tdNome);
        tr.appendChild(tdID);
        tr.appendChild(tdCPF);
        tabela.appendChild(tr);
    });
}

function isAdmin(){
    const admin = localStorage.getItem('admin')
    if(!admin){
        alert("É necessário estar conectado a uma conta de administrador para acessar o painel de relatório.")
        window.location.href = "index.html";
    }
}

document.addEventListener("DOMContentLoaded", isAdmin);


document.getElementById('logout').addEventListener('click', function(){
    localStorage.removeItem('logado');
    localStorage.removeItem('admin');
    window.location.href = "index.html"
});
