function criarLinha(venda) {
    const linha = document.createElement('tr');
    linha.innerHTML = `
            <td class='px-6 py-3 text-left' id="id-venda-${venda.id}">${venda.data}</td>
            <td class='px-6 py-3 text-left' id="id-venda-${venda.id}">${venda.modelo}</td>
            <td class='px-6 py-3 text-left' id="id-venda-${venda.id}">R$${venda.valor}</td>
            <td class='px-6 py-3 text-left' id="id-venda-${venda.id}">${venda.cliente}</td>
            <td class='px-6 py-3 text-left' id="id-venda-${venda.id}">${venda.vendedor}</td>
            `;
    return linha;
}

function criarLinhaVendedor(vendedor) {
    const linha = document.createElement('tr');

    linha.innerHTML = `
        <td class="px-6 py-3 text-left">${vendedor[0]}</td>
        <td class="px-6 py-3 text-left">${vendedor[1]}</td>
    `
    return linha;
}

export default async function dashboard() {
        let resposta = await fetch('http://127.0.0.1:5000/api/dashboard', {
            method: 'GET',
            headers: {'Content-Type': 'application/json'},
        });
    
        const dados = await resposta.json();
        document.getElementById('totalVendas').innerHTML = `R$ ${dados[0]}`;
        //document.getElementById('totalProdutos').innerHTML = dados[1];
        //document.getElementById('totalFornecedores').innerHTML = dados[2];

        const tabela = document.querySelector('#ultimasVendas tbody');
        const tabela_vendor = document.querySelector('#top_vendor tbody');

        const vendas = await fetch('http://127.0.0.1:5000/api/consultar_vendas', {
            method: 'GET',
            headers: {'Content-Type': 'application/json'},
        });
        
        const dadosVendas = await vendas.json();
        dadosVendas.slice(0, 10).forEach(venda => tabela.appendChild(criarLinha(venda)));

        const motosPorVendedor = dadosVendas.reduce((acc, moto) => {
            acc[moto.vendedor] = (acc[moto.vendedor] || 0) + 1;
            return acc;
        }, {});
    
        const sortedObject = Object.fromEntries(
            Object.entries(motosPorVendedor).sort(([,a], [,b]) => b - a)
        );

        Object.entries(sortedObject).slice(0, 19).forEach(vendedorEntry => {
            tabela_vendor.appendChild(criarLinhaVendedor(vendedorEntry))
        })
}

