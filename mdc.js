// MDC - maior divisor comum entre dois números
function mdc(a, b) {
    // O MDC de um número com 0 é o próprio número
    if (b === 0) {
        return a;
    }
    if (a === 0) {
        return b;
    }

    let resto = a % b;
    while (resto !== 0) {
        a = b;
        b = resto;
        resto = a % b;
    }
    return b;
}

module.exports = mdc;
