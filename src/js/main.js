const produto = {
    nome: 'Mouse Gamer',
    preco: 89.90,
    categoria: 'Informática'
}

console.log(produto);
console.log(produto.nome);

const nomes = ["Ana", "Carlos", "Marianna"];
console.log(nomes);
console.log(nomes[2]);

const produtos = [
    {
        nome: 'Teclado Mecânico',
        preco: 199.90,
        categoria: "Informática"
    },
    {
        nome: 'Cadeira Gamer',
        preco: 899.90,
        categoria: "Móveis"
    },
    {
        nome: 'Monitor 24 200hz',
        preco: 1099.90,
        categoria: "Informática"
    },
    
];
produtos.forEach((produto) => {
    console.log(produto.nome);
})
produtos.forEach((produto) => {
    console.log(`${produto.nome} - R$ ${produto.preco.toFixed(2)}`);
})

//const listaProdutos = document.createElement('div');
//const listaProdutos = document.addEventListener('click', () => {});
const listaProdutos = document.getElementById('lista-produtos');
//const listaProdutos = document.getElementsByClassName('classe');
//const listaProdutos = document.querySelector('p #lista-produtos .classe');
//const listaProdutos = document.getElementsByTagName('div');

produtos.forEach((produtos) => {
    listaProdutos.innerHTML += `
        <div class='card'>
            <h2>${produtos.nome}</h2>
            <p><strong>Preço:</strong> R$ ${produtos.preco.toFixed(2)}</p>
            <p><strong>Categoria:</strong> ${produtos.categoria}</p>
        </div>
    `
})