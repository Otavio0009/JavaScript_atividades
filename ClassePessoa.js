class Pesoa {
    nome;
    peso;
    altura;

    constructor(nome, peso, altura) {
        this.nome = nome;
        this.peso = peso;
        this.altura = altura;
    }

    calcularImc() {
        return this.peso / Math.pow(this.altura, 2);
    }

    classificarImc() {
        if (this.calcularImc() < 1.85) {
            return (`${this.nome} está abaixo do peso`);

        } else if (this.calcularImc() >= 18.85 && this.calcularImc() < 25) {

            return(`${this.nome} está com o peso normal!`);

        } else if (this.calcularImc() >= 25 && this.calcularImc() < 30) {

            return (`${this.nome} está acima do peso`);

        } else if (this.calcularImc() >= 30 && this.calcularImc() < 40) {

            return (`${this.nome} está obeso`);

        } else if (this.calcularImc() >= 40) {

            return (`${this.nome} está com obsidade grave!`);
        }
    }
}

const jose = new Pesoa('José', 70, 1.75);

console.log(jose);

let teste = jose.calcularImc().toFixed(2);
console.log(parseFloat(teste));

console.log(jose.classificarImc());