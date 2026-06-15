const aritmetica = 
{
    num1 : 10,
    num2 : 5,
    sumar: function sumar(n1, n2)
    {
        return n1 + n2;
    },

    restar: function restar(n1, n2)
    {
        return n1 - n2;
    },

    multiplicar: function multiplicar(n1, n2)
    {
        return n1 * n2;
    },

    dividir: function dividir(n1, n2)
    {
        if (n2 === 0) 
        { 
            return "Error: División por cero no permitida.";
        }
        return n1 / n2;
    },

    mensaje : descripcion  //alias : funcion
}    

function descripcion()
{
    var mens = "Módulo aritmética con funciones sumar, restar, multiplicar y dividir";
	return mens;
}

/**************************************************************/
aritmetica.mensaje = descripcion; //Función independiente //es lo mismo que mensaje : descripcion (línea 29)
module.exports = aritmetica;     //Objeto aritmetica exportado
