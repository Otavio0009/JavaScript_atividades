function aplicandoDescono(valor, desconto) {
    return valor - (valor * (desconto / 100));
}

function aplicandoJuros(valor, juros) {
    return valor + (valor * (juros / 100));
}

function formaDePagamneto(formatoDePagamento) {
    if (formatoDePagamento === 1) {

    let avista = aplicandoDescono(100, 10);
    avista = avista.toFixed(2);

    console.log('O produto teve 10% de desconto ficando por:', parseFloat(avista), 'R$');

    } else if (formatoDePagamento === 2) {

        let avista = aplicandoDescono(100, 15);
        avista = avista.toFixed(2);

        console.log('O produto teve desconto de 15% passando a custar:', parseFloat(avista), 'R$');

    } else if (formatoDePagamento === 3) {

        console.log('O preço não altera e não possui juros', aplicandoDescono(100, 0), 'R$');
        
    } else if (formatoDePagamento === 4) {

        let avista = aplicandoJuros(100, 10);
        avista = avista.toFixed(2);

        console.log('O produto teve um almente de 10% de juros, passando a custar:', parseFloat(avista), 'R$');

    } else {

        console.log('Não existe essa forma de pagamento!');
    }
}

function main() {

    formaDePagamneto(4);

} main();