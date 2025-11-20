// Recebe um array e devolve apenas os números pares.

const num = [3,4,2,1,6,7,44,22,55,28];

const pares= num.filter((e)=>{
    if(e % 2==0){
        return e 
    }
})


console.log(num);
console.log(pares);  