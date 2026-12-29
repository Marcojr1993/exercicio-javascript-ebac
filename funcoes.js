// Funções dos exercícios de Javascript

// MDC - maior divisor comum entre dois números
function mdc(a, b) {
    let resto = a % b;
    while (resto !== 0) {
        a = b;
        b = resto;
        resto = a % b;
    }
    return b;
}

// Índices do maior e do menor valor de um array
function maiorMenor(numeros) {
    let indiceMaior = 0;
    let indiceMenor = 0;

    for (let i = 1; i < numeros.length; i++) {
        if (numeros[i] > numeros[indiceMaior]) {
            indiceMaior = i;
        }
        if (numeros[i] < numeros[indiceMenor]) {
            indiceMenor = i;
        }
    }

    return { maior: indiceMaior, menor: indiceMenor };
}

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

module.exports = { mdc, maiorMenor, somaMultiplos };
