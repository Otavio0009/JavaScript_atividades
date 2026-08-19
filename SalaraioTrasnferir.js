const {gets, print} = require('./FuncaoAuxiliarSalarioTranferir');

const salarioBruto = gets();
const beneficios = gets();

function calcularPercentualImposto(salario) {
    if (salario > 0 && salario <= 1100) {
        return 0.05;
    } else if (salario > 1100 && salario <= 2500) {
        return 0.10;
    } else if (salario > 2500) {
        return 0.15;
    } else {
        return 'Não tem como trablhar sem receber, e não exxite salario negativo!';
    }
}

const valorFinalDoImposto = calcularPercentualImposto(salarioBruto);
const valorImposto = salarioBruto * valorFinalDoImposto;
const valorATransferir = salarioBruto - valorImposto + beneficios;

print(valorATransferir);