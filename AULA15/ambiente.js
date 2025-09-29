let num = [1,2,3,4,5] // cria um vetor 
num[5] = 9 // adiciona por posição

num.push(7) // adiciona exatamente no final do array
console.log(num.length); // pega o tamanho do vetor
num.sort() // ordena os números no vetor


// console.log(`Meu vetor é ${num}`); 


// for(let pos = 0; pos < num.length; pos++){ // for pra interar sobre os valores do vetor
//     console.log(`A posição ${pos} tem o valor ${num[pos]}`)
// }

for(let pos in num){ // for mais simples
    console.log(`A posição ${pos} tem o valor ${num[pos]}`)
}

console.log(num.indexOf(7)); // retorna o indice onde esta o numero
