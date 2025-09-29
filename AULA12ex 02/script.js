function verificar(){
    var data = new Date()
    var ano = data.getFullYear();
    var fAno = document.getElementById("txtano") 
    var res = document.querySelector('div#res')
    if(fAno.value.length == 0 || fAno.value > ano ){
        alert("Erro!, verifique os dados e tente novamente")
    }
    else{
        var fsex = document.getElementsByName('radsex')
        var idade = ano - fAno.value;
        var genero = ''
        var img = document.createElement('img') // criando uma img dinamicamente
        img.setAttribute('id' , 'imagem') // colocando um id na minha tag img
        img.style.paddingTop = '20px' // coloca um padding na imagem dinamicamente
        if(fsex[0].checked){
            genero = 'Homem'
            if(idade >= 0 && idade <= 10){
                
                img.setAttribute('src', './imgs/bebeHomem.jpg')
            }
            else if(idade <= 21){
                img.setAttribute('src', './imgs/jovemHomem.jpg')
            }
            else if(idade < 50){
                img.setAttribute('src', './imgs/homemAdulto.jpg')

            }
            else{
               img.setAttribute('src', './imgs/homemIdoso.jpg')
 
            }
        }
        else{
            genero = 'Mulher'
            if(idade >= 0 && idade <= 10){
              img.setAttribute('src', './imgs/bebeMulher.jpg')
            }
            else if(idade <= 21){
                img.setAttribute('src', './imgs/jovemMulher.jpg')
            }
            else if(idade < 50){
                img.setAttribute('src', './imgs/mulherAdulta.jpg')

            }
            else{
               img.setAttribute('src', './imgs/mulherIdosa.jpg')
 
            }
        }
        res.innerHTML = `Detectamos ${genero} com ${idade} anos`
        res.appendChild(img) // coloca a tag img dentro da div res 
    }
}