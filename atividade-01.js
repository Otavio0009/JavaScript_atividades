const preco_do_combustivel = 6.20;
const gasto_medio_de_combustivel_por_km = 27;
const distancia_em_km = 302;

/*Cauculo*/

const litros_necesarios = distancia_em_km / gasto_medio_de_combustivel_por_km;
const custo_total = litros_necesarios * preco_do_combustivel

/*Saida*/

console.log(custo_total.toFixed(2));