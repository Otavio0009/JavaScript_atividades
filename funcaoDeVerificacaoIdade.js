function verificacaoDeIdade(idade) {
    if (idade > 0 && idade < 18) {

        console.log('Menor de idade!');

    } else if (idade >= 18) {

        console.log('Maior de idade');
    }
} verificacaoDeIdade(20);