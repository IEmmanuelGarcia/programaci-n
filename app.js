// Variables
// Var No es recmendada porque es redeclarable o reasignable

// case sensitive es para mayusculas y minusculas
// camelCase -> cada palabra que siga es que empiece en mayúscila. La primera en minúscula
// PascalCase -> cada palabra que siga es que empiece en mayúscula. La primera en mayúscula
// snake_case -> cada palabra que siga es que empiece en minúscula y separada por un guión bajo
// Tiene que referirse al contenido que va a tener la variable
// Tiene que ser representativo del contenido
// No puede empezar por números
// No puede tener espacios
// No puede tener caracteres especiales, excepto el guión bajo y el dólar
// No puede ser una palabra reservada de JavaScript
var variablenorecomendada;

variablenorecomendada = "Esta variable no se recomienda usarla";

var declararyasignar = "Declarando y asignando valor";

let variableRecomendada = "Esta variable si se recomienda usarla";
//Reasignar valor
variableRecomendada = "nuevo valor";



// Tipo Constante
// No se puede reasignar ni redeclarar
const usuario = "Emma";
//No puedo redeclarar
// let usuario
//No puedo reasignar
// usuario = "otro usuario"


// Scope tiene llaves
//Global
let edad;
edad = 32;
{
// Local
let userName = "Emma";   
let edad = 37;
    console.log("Local: ", userName , edad);
}
//console.log("Global: " , edad);
//Tipos de datos
//Number
let age = 32; //Type number | int = entero
let average = 47.7; //Type number | float = decimal
//String
// Comillas dobles
let user ="emmaPrograming"  //Type string | cadena de texto || caracter
let char = 'e' //Type string | cadena de texto || caracter

// Comillas simples
let name = 'Emma' //Type string | cadena de texto || caracter

//Backticks o Template literalsc|| template strings
let lastName = `Garcia
                Es
                un
                texto
                literal`
let errors = 4;

let message = `Usted tiene ${errors} errores para solucionar`

let msg = "Usted tiene " + errors + " errores para solucionar"


//OPERADORES
    //Aritmeticos
    const suma = 3 + 3; //6
    const resta = 3 - 3; //0
    const multiplicacion = 3 * 3; //9
    const division = 3 / 3; //1
    const modulo = 10 % 3; //1


let a = 3;
const b = '3';
const c = 5;

// Comparacion

// `==` comparacion (solo valor)
// `===` comparacion estricta (valor y tipo de dato)

//Distinto de
// `!=` diferente (solo valor)
// `!==` diferente estricto (valor y tipo de dato)
const diferente = a != b; //false
const diferenteEstricto = a !== b; //true


//Type Booleano = true o false
const resultado = a == b; //true (compara valor)


// `=` es asignacion
const d = `un valor`;

// MAyor y menor que
// `>` mayor que
// `<` menor que
// `>=` mayor o igual que
// `<=` menor o igual que
const resultadoMayor = a > c; //false
const resultadoMenor = a < c; //true
const resultadoMayorIgual = a >= b; //true
const resultadoMenorIgual = a <= c; //true

//De asignacion
a = 3;
//a += 2;
//Aumentar y disminuir
//a++; //a = a + 1
a--; //a = a - 1
console.log(a);
