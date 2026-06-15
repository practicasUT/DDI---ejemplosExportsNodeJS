const aritmetica = {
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
}    

function descripcion()
{
    var mens = "Módulo aritmética con funciones sumar, restar, multiplicar y dividir";
	return mens;
}


/**************************************************************/
module.exports = aritmetica;     //Objeto aritmetica exportado
module.exports.descripcion = descripcion; //Función independiente exportado
//exports.descripcion = descripcion; //Si utiliza module.exports, no puede utilizar exports

/************************* Otra forma *************************/
/*
module.exports.n1          = aritmetica.num1;
module.exports.n2          = aritmetica.num2;
module.exports.sumar       = aritmetica.sumar;
module.exports.restar      = aritmetica.restar;
module.exports.multiplicar = aritmetica.multiplicar;
       exports.dividir     = aritmetica.dividir; //Sí funciona así
//module.exports.descripcion   = descripcion;  //Sí funciona así
       exports.descripcion     = descripcion;  //Sí funciona así
*/