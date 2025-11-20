// Dado um array de números, devolve apenas os que são maiores que 10.

const num = [ 1, 3, 8, 11, 20, 33, 31, 44] 

const num10 = num.filter((e)=>{
    return e > 10 
})

console.log(num); 
console.log(num10); 