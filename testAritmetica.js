const arit = require('./aritmetica');

console.log("\nResultados del Objeto aritmetica y su función descripcion independiente");
console.log(`          La suma de: ${arit.num1} y ${arit.num2} es: ${arit.sumar(arit.num1, arit.num2)}`); // Imprime 15
console.log(`          La suma de: ${arit.num1} y ${arit.num2} es: ${arit.sumar(arit.num1, arit.num2)}`); // Imprime 15
console.log(`         La resta de: ${arit.num1} y ${arit.num2} es: ${arit.restar(arit.num1, arit.num2)}`); // Imprime 5
console.log(`La multiplicación de: ${arit.num1} y ${arit.num2} es: ${arit.multiplicar(arit.num1, arit.num2)}`); // Imprime 50
console.log(`         Descripción: ${arit.mensaje()}`);


//Desestructuración de objetos para importar solo las funciones (dividir) y variables (num1) necesarias
const { dividir, num1 } = require('./aritmetica'); 
console.log(`      La división de: ${num1} y ${arit.num2} es: ${dividir(arit.num1, arit.num2)}`); // Imprime 2
console.log(arit)