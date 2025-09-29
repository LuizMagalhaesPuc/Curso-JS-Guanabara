function gerarTabuada(){
    let valorInput = document.getElementById("valorNumero");
    let tabela = document.querySelector("#selTab");

    if(valorInput.value.length == 0){ // verifica se a string está vazia
        alert("Erro, o campo não pode ficar vazio")
    }
    else{ // se não estiver, transforma ela em número
        tabela.innerHTML = ""; // limpar cada vez que clicar no botao
        valorInput = Number(valorInput.value)
        for(let i = 1; i <= 10; i++){
                let item = document.createElement('option')
                item.text = `${valorInput} X ${i} = ${valorInput * i}`
                
                tabela.appendChild(item) // adicionar o item dentro da tabela select no html
        }
    }
}