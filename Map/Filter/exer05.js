//Recebe um array de idades e devolve apenas as ≥ 18.

const num = [ 10,20,1,22,29,18,25,33,31,40,59];

const maior18 = num.filter((e)=>{
     if(e>=18){

        return e 
     }
})


console.log(num);
console.log(maior18); 