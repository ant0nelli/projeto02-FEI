//Botão buscar cliente
document.getElementById('buscar-compras').addEventListener('click', buscarCompras);

function buscarCompras() {
    document.getElementById('espaco-tabela').style.display = 'none';
    event.preventDefault();


    //Separar os inputs do relatorio de buscar compra
    const filtroId = document.getElementById('input-id-compra').value.trim().toLowerCase();
    const filtroCliente = document.getElementById('input-id-cliente').value.trim().toLowerCase();
    const filtroProduto = document.getElementById('input-id-produto').value.trim().toLowerCase();
    const filtroData = document.getElementById('input-data').value;
    const filtroQnt = document.getElementById('input-quantidade').value;
    const filtroPreco = document.getElementById('input-preco').value;

    //Arrumar o input das datas para poder comparar no relatório
    let novoFiltroData = '';
    if (filtroData) {
        const [ano, mes, dia] = filtroData.split('-');
        novoFiltroData = `${dia}/${mes}/${ano}`
    }


    const tabela = document.querySelector('.resultado-tabela');
    tabela.innerHTML = '';


    const comprasSalvas = JSON.parse(localStorage.getItem('compras')) || [];
    const todasCompras = [...compras, ...comprasSalvas];


    const resultado = todasCompras.filter(c => {

        if (filtroId && !c.id.toLowerCase().includes(filtroId)) return false;

        if (filtroCliente && !c.cliente.toLowerCase().includes(filtroCliente)) return false;

        if (novoFiltroData && c.data !== novoFiltroData) return false;

        if (filtroPreco && parseFloat(c.valor) !== parseFloat(filtroPreco)) return false;

        if (filtroQnt && !c.quantidade.includes(parseInt(filtroQnt))) return false;

        if (filtroProduto && !c.produto.some(p => p.toLowerCase().includes(filtroProduto))) return false;

        return true;
    });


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
