// Usa map() para devolver apenas os nomes.


const pessoa = [{ nome: "Ana", idade: 20 }, { nome: "João", idade: 30 }];

const nome = pessoa.map((e)=>{

    return e.nome 
})


console.log(nome)
