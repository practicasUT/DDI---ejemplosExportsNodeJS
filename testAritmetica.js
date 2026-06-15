const arit = require('./aritmetica');

console.log(`          La suma de: ${arit.n1} y ${arit.n2} es: ${arit.sumarInt(arit.n1, arit.n2)}`); // Imprime 15
console.log(`         La resta de: ${arit.n1} y ${arit.n2} es: ${arit.restar(arit.n1, arit.n2)}`); // Imprime 5
console.log(`La multiplicación de: ${arit.n1} y ${arit.n2} es: ${arit.multiplicar(arit.n1, arit.n2)}`); // Imprime 50

//Desestructuración de objetos para importar solo las funciones (dividir) y variables (num1) necesarias
const { dividir, n1 } = require('./aritmetica'); 
console.log(`      La división de: ${n1} y ${arit.n2} es: ${dividir(arit.n1, arit.n2)}`); // Imprime 2