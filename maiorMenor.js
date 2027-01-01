// Índices do maior e do menor valor de um array
function maiorMenor(numeros) {
    // Array vazio não tem maior nem menor, então retorno -1 nos dois
    if (numeros.length === 0) {
        return { maior: -1, menor: -1 };
    }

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

module.exports = maiorMenor;
