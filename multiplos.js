// Exercício módulo 20 - Programando com Javascript
// Encontrar os múltiplos de 5 ou de 7 menores que 1000

function somaMultiplos() {
    let soma = 0;
    let numeros = [];

    for (let i = 1; i < 1000; i++) {
        if (i % 5 === 0 || i % 7 === 0) {
            numeros.push(i);
            soma = soma + i;
        }
    }

    console.log("Múltiplos de 5 ou 7 menores que 1000:");
    console.log(numeros.join(", "));
    console.log("Quantidade de números:", numeros.length);
    console.log("Soma total:", soma);
}

somaMultiplos();
