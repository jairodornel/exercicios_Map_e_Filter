// Num array de palavras, devolve somente as que têm mais de 5 letras.


const palavras = ["Amor", "Goiabada", "Rapadora", "Ola", "Carambola"];

const maior5 = palavras.filter((e,i)=>{
     let maior = palavras[i].length
    if(maior > 5){
        return e 
    }
})

console.log(palavras) 
console.log(maior5) 