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

function descripcion()
{
    var mens = "Módulo aritmética con funciones sumar, restar, multiplicar y dividir";
	return mens;
}

const aritmetica = {};  //Este es un objeto vacio, se debe agregar operaciones al objeto.
aritmetica.n1 = num1;   //objeto.propiedad = variable
aritmetica.n2 = num2;
aritmetica.sumar       = sumar;       //objeto.alias = funcion
aritmetica.restar      = restar;
aritmetica.multiplicar = multiplicar;
aritmetica.dividir     = dividir;

module.exports = aritmetica;     //Objeto aritmetica exportado
module.exports.descripcion = descripcion; //Función independiente exportado
//exports.descripcion = descripcion; //Si utiliza module.exports, no puede utilizar exports