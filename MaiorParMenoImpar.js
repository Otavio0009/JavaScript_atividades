const {gets, print} = require('./FuncaoAuxiliarMaiorParMenorImpar');

const numero = gets();

let maiorPar = -Infinity;
let menorImar = Infinity;

for (let index = 0; index < numero; index++) {
    const verificao = gets();

    if (verificao % 2 === 0) {

        if (verificao > maiorPar) {
            maiorPar = verificao;
        }

    } else {

        if (verificao < menorImar) {
            menorImar = verificao;
        }
    }
}

print(`Maior número par: ${maiorPar}`);
print(`Menor número ímpar: ${menorImar}`);