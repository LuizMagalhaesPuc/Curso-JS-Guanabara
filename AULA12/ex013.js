// aula de switch case com JS 
var agora = new Date() // pega a data ou horário atual Domingo começa com 0 e sabado é 6
var diaSemana = agora.getDay() // pega o dia da semana


switch(diaSemana){
    case 0:
        console.log('Domingo')
        break;
    case 1:
        console.log('Segunda Feira')
        break;
    case 2:
        console.log('Terça Feira')
        break;
    case 3:
        console.log('Quarta Feira')
        break;
    case 4:
        console.log('Quinta Feira')
        break;
    case 5:
        console.log('Sexta Feira')
        break;
    case 6:
        console.log('Sábado')
        break;
    default:
        console.log('Dia Inválido')
        break;
}