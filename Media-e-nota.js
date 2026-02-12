const primeira_nota = 9;
const segunda_nota = 9;
const terceira_nota = 9;

const media = (primeira_nota + segunda_nota + terceira_nota) / 3;

// && é a mesmaa coisa que and e or é ||; (&& = and e || = or)

if (media >=0 && media < 5) {

    console.log('Sua media foi:', media.toFixed(2), 'você está reprovado!');

} else if (media >= 5 && media < 7) {

    console.log('Sua média foi:', media.toFixed(2), 'você está em recuperação!');

} else if (media >=7 && media <= 10) {

    console.log('Sua média foi:', media.toFixed(2), 'você foi aprovado! Meus parabens!');
}
