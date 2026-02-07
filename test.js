// 📝 MEJORA: Importar todas las funciones al inicio (no dentro de cada test)
const { sum, fromEuroToDollar, fromDollarToYen, fromYenToPound } = require('./app.js');

// 📝 MEJORA: Usar describe() para agrupar tests relacionados
// Esto mejora la organización y legibilidad del output

describe('Mathematical Operations', () => {
    test('adds 14 + 9 to equal 23', () => {
        // 📝 MEJORA: Agregado espacio después de la coma
        const total = sum(14, 9);
        expect(total).toBe(23);
    });
});

describe('Currency Conversions', () => {
    describe('fromEuroToDollar', () => {
        test('converts 3.5 euros to 3.745 dollars', () => {
            expect(fromEuroToDollar(3.5)).toBe(3.745);
        });
    });

    describe('fromDollarToYen', () => {
        test('converts 10 dollars to 1490.3 yen (1 USD = 149.03 JPY)', () => {
            expect(fromDollarToYen(10)).toBe(1490.3);
        });
    });

    describe('fromYenToPound', () => {
        test('converts 1000 yen to 7.2 pounds (1 JPY = 0.0072 GBP)', () => {
            expect(fromYenToPound(1000)).toBe(7.2);
        });
    });
});
