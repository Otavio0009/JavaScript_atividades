
const preco_do_etanol = 4.54;
const preco_da_gasolina = 6.20;
let qual_e_o_tipo_de_conbustivel_que_esta_no_seu_carro = 'etanol'; // a stirng pode ser difinida por aspas duplas("") ou simples('') ou pela craze(``)
const gasto_medio_de_combustivel_por_km = 27;
const distancia_em_km = 302;

let corigindo_bags = qual_e_o_tipo_de_conbustivel_que_esta_no_seu_carro.toUpperCase()//A estring maiuscula

/*Cauculo*/

const litros_necesarios = distancia_em_km / gasto_medio_de_combustivel_por_km;

if (corigindo_bags === 'ETANOL') {

    const custo_total = litros_necesarios * preco_do_etanol;

    /*Saida*/

    console.log(custo_total.toFixed(2));

} else {

    const custo_total = litros_necesarios * preco_da_gasolina

    /*Saida*/

    console.log(custo_total.toFixed(2));
}

