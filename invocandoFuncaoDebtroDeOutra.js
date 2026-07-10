function escrevaMeuNome(nome) {
    return 'Olá, eu sou ' + nome + '!';

}

function verificacaoDeIdade(idade) {
    if (idade > 0 && idade < 18) {

        console.log(escrevaMeuNome('Arthu') + ' e sou menor de idade!');

    } else if (idade >= 18) {

        console.log(escrevaMeuNome('Hélio') + ' e sou maior de idade');
    }
} verificacaoDeIdade(20);