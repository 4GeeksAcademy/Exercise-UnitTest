const sum = (a,b) => {
    return a+b
}
console.log(sum(7,3))

const fromEuroToDollar = function(valueInEuro) {
    return valueInDollar = valueInEuro * 1.07;;
}
const fromDollarToYen = function(valueInDollar) {   
    return valueInYen = valueInDollar * 149.03;;
}
const fromYenToPound = function(valueInYen) {
    return valueInPound = valueInYen * 0.0072;;
}
console.log(fromYenToPound(1000))
module.exports = { sum, fromEuroToDollar, fromDollarToYen, fromYenToPound }