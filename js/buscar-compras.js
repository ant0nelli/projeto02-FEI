//Botão buscar cliente
document.getElementById('buscar-compras').addEventListener('click', buscarCompras);

function buscarCompras() {
    document.getElementById('espaco-tabela').style.display = 'none';
    event.preventDefault();
    const valor = document.getElementById('input-buscar-compras').value;
    console.log(valor);
    const tabela = document.querySelector('.resultado-tabela');
    tabela.innerHTML = '';

    const comprasSalvas = JSON.parse(localStorage.getItem('compras')) || [];
    const todasCompras = [...compras, ...comprasSalvas];


    const resultado = todasCompras.filter(u =>
        u.cliente.toLowerCase().includes(valor) ||
        u.valor.toString().includes(valor) ||
        u.produto.toLowerCase().includes(valor) ||
        u.id.toLowerCase().includes(valor) ||
        u.data.includes(valor)
    );


    // Header
    const thead = document.createElement('thead');
    const trHead = document.createElement('tr');
    const thCliente = document.createElement('th');
    const thData = document.createElement('th');
    const thValor = document.createElement('th');
    const thProduto = document.createElement('th');
    const thID = document.createElement('th');
    const thQuantidade = document.createElement('th');

    thCliente.textContent = 'Cliente';
    thData.textContent = 'Data';
    thValor.textContent = 'Valor';
    thProduto.textContent = 'Produto';
    thID.textContent = 'ID';
    thQuantidade.textContent = 'Quantidade';






    trHead.appendChild(thCliente);
    trHead.appendChild(thData);
    trHead.appendChild(thValor);
    trHead.appendChild(thProduto);
    trHead.appendChild(thID);
    trHead.appendChild(thQuantidade);
    thead.appendChild(trHead);
    tabela.appendChild(thead)


    resultado.forEach(compra => {
        const tr = document.createElement('tr');

        const tdCliente = document.createElement('td');
        const tdData = document.createElement('td');
        const tdValor = document.createElement('td');
        const tdProduto = document.createElement('td');
        const tdID = document.createElement('td');
        const tdQuantidade = document.createElement('td');

        tdCliente.textContent = compra.cliente;
        tdData.textContent = compra.data;
        tdValor.textContent = compra.valor;
        tdProduto.textContent = compra.produto;
        tdID.textContent = compra.id;
        tdQuantidade.textContent = compra.quantidade;

        tr.appendChild(tdCliente);
        tr.appendChild(tdData);
        tr.appendChild(tdValor);
        tr.appendChild(tdProduto);
        tr.appendChild(tdID);
        tr.appendChild(tdQuantidade);


        tabela.appendChild(tr);
    });

}
