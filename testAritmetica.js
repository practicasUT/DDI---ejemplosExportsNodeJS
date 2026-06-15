const arit = require('./aritmetica');

console.log("\nResultados del Objeto aritmetica y su función descripcion independiente");
console.log(`          La suma de: ${arit.num1} y ${arit.num2} es: ${arit.sumar(arit.num1, arit.num2)}`); // Imprime 15
console.log(`          La suma de: ${arit.n1} y ${arit.n2} es: ${arit.sumar(arit.n1, arit.n2)}`); // Imprime 15
console.log(`         La resta de: ${arit.n1} y ${arit.n2} es: ${arit.restar(arit.n1, arit.n2)}`); // Imprime 5
console.log(`La multiplicación de: ${arit.n1} y ${arit.n2} es: ${arit.multiplicar(arit.n1, arit.n2)}`); // Imprime 50
console.log(`         Descripción: ${arit.descripcion()}`);


//Desestructuración de objetos para importar solo las funciones (dividir) y variables (num1) necesarias
const { dividir, n1 } = require('./aritmetica'); 
console.log(`      La división de: ${n1} y ${arit.n2} es: ${dividir(arit.n1, arit.n2)}`); // Imprime 2
console.log(arit)