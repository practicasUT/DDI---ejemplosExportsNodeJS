var num1 = 10;
var num2 = 5;

function sumar(n1, n2)
{
    return n1 + n2;
}

function restar(n1, n2)
{
    return n1 - n2;
}

function multiplicar(n1, n2)
{
    return n1 * n2;
}

// console.log("La suma de " + num1 + " y " + num2 + " es: " + sumar(num1, num2)); // Imprime 15
// console.log("La resta de " + num1 + " y " + num2 + " es: " + restar(num1, num2)); // Imprime 5
// console.log("La multiplicación de " + num1 + " y " + num2 + " es: " + multiplicar(num1, num2)); // Imprime 50

console.log(`La suma de ${num1} y ${num2} es: ${sumar(num1, num2)}`); // Imprime 15
console.log(`La resta de ${num1} y ${num2} es: ${restar(num1, num2)}`); // Imprime 5
console.log(`La multiplicación de ${num1} y ${num2} es: ${multiplicar(num1, num2)}`); // Imprime 50