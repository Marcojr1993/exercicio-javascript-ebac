const { mdc, maiorMenor, somaMultiplos } = require('./funcoes');

describe('Testes da função mdc', () => {
    test('mdc de 12 e 18 deve ser 6', () => {
        expect(mdc(12, 18)).toBe(6);
    });

    test('mdc de 20 e 30 deve ser 10', () => {
        expect(mdc(20, 30)).toBe(10);
    });

    test('mdc de 7 e 5 deve ser 1', () => {
        expect(mdc(7, 5)).toBe(1);
    });
});

describe('Testes da função maiorMenor', () => {
    test('deve retornar os índices do maior e do menor valor', () => {
        const resultado = maiorMenor([10, 5, 30, 2, 15]);
        expect(resultado.maior).toBe(2);
        expect(resultado.menor).toBe(3);
    });

    test('deve funcionar com números negativos', () => {
        const resultado = maiorMenor([-5, 0, -20, 8]);
        expect(resultado.maior).toBe(3);
        expect(resultado.menor).toBe(2);
    });
});

describe('Testes da função somaMultiplos', () => {
    test('a soma dos múltiplos de 5 ou 7 menores que 1000 deve ser 156361', () => {
        expect(somaMultiplos()).toBe(156361);
    });
});
