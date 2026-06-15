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

function dividir(n1, n2)
{
    if (n2 === 0) 
    { 
        return "Error: División por cero no permitida.";
    }
    return n1 / n2;
}

//exportar todas las funciones, sintaxis: exports.aliasNombreFuncion = nombreFuncion;
exports.sumarInt = sumar;
exports.restar = restar;
exports.multiplicar = multiplicar;
exports.dividir = dividir;
//exportar variables
exports.n1 = num1;
exports.n2 = num2;