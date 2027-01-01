const somaMultiplos = require('./multiplos');

describe('Testes da função somaMultiplos', () => {
    test('a soma dos múltiplos de 5 ou 7 menores que 1000 deve ser 156361', () => {
        expect(somaMultiplos()).toBe(156361);
    });
});
