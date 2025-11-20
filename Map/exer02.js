// Recebe um array de números e devolve um array de strings.

const num = [11,22,33,44,55,66,77] 

const numText = num.map((e)=>{
    return e.toString();  
})


console.log(num) 
console.log(numText) 