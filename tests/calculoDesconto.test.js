const aplicarDesconto = require('../src/calculoDesconto');
const resultado = aplicarDesconto(850, 15);
console.log(resultado.valorDesconto);
console.log(resultado.valorFinal);