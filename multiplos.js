// Exercício módulo 20 - Programando com Javascript
// Soma dos múltiplos de 5 ou de 7 menores que 1000

function somaMultiplos() {
    let soma = 0;

    for (let i = 1; i < 1000; i++) {
        if (i % 5 === 0 || i % 7 === 0) {
            soma = soma + i;
        }
    }

    return soma;
}

module.exports = somaMultiplos;
