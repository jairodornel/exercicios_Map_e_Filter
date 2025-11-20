// Num array de preços, aplica IVA (23%) a cada um com map() e devolve o novo array.

const preco = [220, 100, 200, 3800, 430,565]; 

const ivaPreco= preco.map((e)=>{
    return e * 1.23 
})

console.log(preco);
console.log(ivaPreco); 

