const alunos = [
    {
        nome: 'Ana',
        idade: 20,
        curso: 'Engenharia de Software',
        nota:8.5
    },
    {
        nome: 'Carlos',
        idade: 22,
        curso: 'Engenharia da Computação',
        nota:7.5
    },
    {
        nome: 'José',
        idade: 28,
        curso: 'Análise e Desenvolvimento de Sistemas',
        nota:9
    },
    {
        nome: 'Paulo',
        idade: 50,
        curso: 'IA',
        nota:10
    },
    {
        nome: 'Pedro',
        idade: 17,
        curso: 'Engenharia de Software',
        nota:5
    },
 
];
const listaAlunos = document.getElementById('lista-alunos');
alunos.forEach((aluno) => {
    const situacao = aluno.nota >=6 ? 'Aprovado' : 'Revisar Conteúdo';
    listaAlunos.innerHTML += `
        <div class="card">
            <h3>${aluno.nome}</h3>
            <p><strong>Idade: </strong>${aluno.idade}</p>
            <p><strong>Curso: </strong>${aluno.curso}</p>
            <p><strong>Nota: </strong>${aluno.nota}</p>
            <p><strong>Situação: </strong>${situacao}</p>
        </div>
    `
})