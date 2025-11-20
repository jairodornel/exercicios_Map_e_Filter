//Dado um array de nomes, devolve apenas os que começam com “A”.

const nomes = [ "Amanda", "Jairo", "Andre ", "Pedro", "Amelio"]

const nomeA= nomes.filter((e)=>{
    if(e[0]== "A"){
        return e 
    }
})

console.log(nomes)
console.log(nomeA) 