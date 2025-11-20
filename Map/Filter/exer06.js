// Num array de produtos com {nome, preço}, devolve apenas os que custam menos de 20€. 


const produtos = [{nome: "Bola" , preco: 15}, {nome: "Pneu", preco: 60},{nome: "Colchão", preco: 10}]

const menor20 = produtos.filter((e)=>{
    if (e.preco <20 ){
        return e 
    }
})


console.log(produtos);
console.log(menor20);  


