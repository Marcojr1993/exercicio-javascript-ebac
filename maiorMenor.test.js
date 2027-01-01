const maiorMenor = require('./maiorMenor');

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

    test('array vazio deve retornar -1 para maior e menor', () => {
        const resultado = maiorMenor([]);
        expect(resultado.maior).toBe(-1);
        expect(resultado.menor).toBe(-1);
    });
});
