function carregar(){
    var msg = document.getElementById('msg')
    var img = document.getElementById('imagem')
    var data = new Date()
    var hora = data.getHours();
    msg.innerHTML = `Agora são ${hora} horas.`

    if(hora >= 0 && hora < 12){
        img.src = 'imgs/manha.jpg' // insere a foto da manha no arquivo js
        document.body.style.background = '#e2cd9f' // coloca uma cor nova por JS
    }
    else if(hora < 18){
        img.src = 'imgs/tarde.jpg' // insere foto tarde
        document.body.style.background = '#b9846f'
    }
    else{
        img.src = 'imgs/noite.jpg' // insere foto noite
        document.body.style.background = '#515154'
    }
}
