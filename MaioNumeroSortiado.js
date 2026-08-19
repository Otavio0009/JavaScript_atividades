const {gets, print} = require('./SorteioDoMaiorNumero');

const numerosSortiados = [];

// Primeira forma de resoluçao efetuada:

/*for (let index = 0; index < 5; index++) {
   const numerosSortiado = gets();
   numerosSortiados.push(numerosSortiado);
}

let maiorValor = 0;

for (let index = 0; index < numerosSortiados.length; index++) {
    const numeroSortiado = numerosSortiados[index];

    if (numeroSortiado > maiorValor) {

        maiorValor = numeroSortiado;
    }
}*/

// simplificando resolução:

const quantidadeDeAluno = gets();
let maiorValor = 0;

for (let index = 0; index < quantidadeDeAluno; index++) {
    const numeroSortiado = gets();
    numerosSortiados.push(numeroSortiado);

    if(maiorValor < numeroSortiado) {
        maiorValor = numeroSortiado;
    }
    
}

print(numerosSortiados);
print(maiorValor);