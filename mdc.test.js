const mdc = require('./mdc');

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

    test('mdc de 5 e 0 deve ser 5', () => {
        expect(mdc(5, 0)).toBe(5);
    });

    test('mdc de 0 e 5 deve ser 5', () => {
        expect(mdc(0, 5)).toBe(5);
    });
});
