function parImp(n){
    if (n % 2 == 0){
        return "É par"
    }
    else{
        return "É ímpar"
    }
}

let num = 12
let result = parImp(num);
console.log(`O número ${num} ${parImp(num)}`)