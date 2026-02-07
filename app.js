// 📝 Función: Suma dos números
const sum = (a, b) => {
    return a + b;
};

// 📝 Función: Convierte de Euros a Dólares
// 1 EUR = 1.07 USD
const fromEuroToDollar = function(valueInEuro) {
    // 📝 CORREGIDO: Removido ;; doble y asignación innecesaria
    // ANTES: return valueInDollar = valueInEuro * 1.07;;
    return valueInEuro * 1.07;
};

// 📝 Función: Convierte de Dólares a Yenes
// 1 USD = 149.03 JPY
const fromDollarToYen = function(valueInDollar) {
    return valueInDollar * 149.03;
};

// 📝 Función: Convierte de Yenes a Libras
// 1 JPY = 0.0072 GBP
const fromYenToPound = function(valueInYen) {
    return valueInYen * 0.0072;
};

// 📝 CORREGIDO: Removidos console.log() - no deben estar en código de producción
// Los tests ya verifican que las funciones funcionan correctamente

module.exports = { sum, fromEuroToDollar, fromDollarToYen, fromYenToPound };
