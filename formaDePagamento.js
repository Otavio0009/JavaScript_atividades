const valor_do_produto = 100;
let pagamento = 3;

if (pagamento === 1) {

    let avista = valor_do_produto - (valor_do_produto * 0.10);
    avista = avista.toFixed(2);

    console.log('O produto teve 10% de desconto ficando por:', parseFloat(avista), 'R$');

} else if (pagamento === 2) {

    let avista = valor_do_produto - (valor_do_produto * 0.15);
    avista = avista.toFixed(2)

    console.log('O produto teve desconto de 15% passando a custar:', parseFloat(avista), 'R$');

} else if (pagamento === 3) {

    console.log('O preço não altera e não possui juros', valor_do_produto / 2, 'R$');
    
} else {

    let avista = valor_do_produto + (valor_do_produto * 0.10)
    avista = avista.toFixed(2)

    console.log('O produto teve um almente de 10% de juros, passando a custar:', parseFloat(avista), 'R$')
}