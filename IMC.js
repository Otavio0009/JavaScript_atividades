const peso = 190;
const altura = 1.80;

let imc = peso / Math.pow(altura, 2) //(altura * altura)
imc = imc.toFixed(2)

if(imc < 18.5){

    console.log(parseFloat(imc), 'Abaicho do peso')

} else if (imc >= 18.5 && imc < 25){

    console.log(parseFloat(imc), 'Peso normal')

} else if(imc >= 25 && imc < 30){

    console.log(parseFloat(imc), 'Acima do peso')

} else if(imc >= 30 && imc < 40){

    console.log(parseFloat(imc), 'Obesidade')

} else if (imc >= 40){

    console.log(parseFloat(imc), 'Obesidade Grave')
}