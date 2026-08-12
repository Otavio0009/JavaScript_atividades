class Carro {
    marca;
    cor;
    gastoMedioKm;

    constructor(marca, cor, gastoMedioKm) {
        this.marca = marca;
        this.cor = cor;
        this.gastoMedioKm = gastoMedioKm;
    }

    valorGastoDeCombustivel(km, precoGasolina) {
        return km * this.gastoMedioKm * precoGasolina;
    }
}

const audi = new Carro("Audi", "Vermelho", 1/11);
console.log(audi)
console.log(audi.valorGastoDeCombustivel(70, 5));

