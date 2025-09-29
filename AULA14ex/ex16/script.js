function contar(){
    let valorInicio = Number(document.querySelector('#numberInicio').value);
    let valorFim = Number(document.querySelector('#numberFim').value);
    let valorPasso = Number(document.getElementById('numberPasso').value);
    let result = document.getElementById("result");
        result.innerHTML = `<p>Contando:</p> `;

    if(valorInicio == "" || valorFim == "" || valorPasso.value == ""){
        alert('Erro, nenhum campo pode estar vazio, por favor insira um valor.')
    }
    else{
        if(valorPasso <= 0){
            valorPasso = 1;
            alert("Erro, considerando passo igual a 1")
        }
        if(valorFim <= valorInicio){
            for(let i = valorInicio; i >= valorFim; i -= valorPasso){
                result.innerHTML += `${i} \u{1F449} `

            }
        }
        else{  
        for(let i = valorInicio; i <= valorFim; i += valorPasso){
            result.innerHTML += `${i} \u{1F449} `
        }
        }
        result.innerHTML += "\u{1F3C1}"
    }

}
