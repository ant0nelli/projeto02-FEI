//Botão buscar cliente
document.getElementById('botao-buscar-clientes').addEventListener('click', buscarClientes);

function buscarClientes() {
    document.getElementById('espaco-tabela').style.display = 'none';
    event.preventDefault();
    const valor = document.getElementById('input-buscar-clientes').value;
    console.log(valor);
    const tabela = document.querySelector('.resultado-tabela');
    tabela.innerHTML = '';

    const resultado = usuarios.filter(u =>
        u.nome.toLowerCase().includes(valor) ||
        u.email.toLowerCase().includes(valor) ||
        u.cpf.includes(valor) ||
        u.id.toLowerCase().includes(valor)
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
