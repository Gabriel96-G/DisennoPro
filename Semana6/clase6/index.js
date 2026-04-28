// print() -> Python
console.log("Hola, Mundo!");

let nombre = "Luis";

if (nombre === "Luis") {
  nombre = 3.1415161718;
  let apellido = "Cascante";
  let elProfeEsFeo = true;
  console.log(nombre, apellido);
}

// console.log(nombre, apellido);

// Operaciones matemáticas
let num1 = 4;
let num2 = 7;
let suma = num1 + num2;
console.log(suma);

let resta = num1 - num2;
let multiplicacion = num1 * num2;
let division = num1 / num2;
console.log(resta, multiplicacion, division);

let residuo = num1 % num2;
console.log(residuo);

let esPar = num1 % 2;
console.log(esPar);

// Operaciones de strings
let texto1 = "Ay";
let texto2 = "Miguel!";
let nuevoTexto = texto1.concat(texto2);
console.log(nuevoTexto);

let nombre1 = "Luis";
let apellido1 = "Cascante";
let numeroOrden = 784265;

let stringTemplate = `Hola estimadísimo ilustre señor don ${nombre} ${apellido1} su orden número ${numeroOrden} le debería llegar en 3 días hábiles.`;

// Operaciones de comparación
let verdadero = true;
let falso = false;

let igualdad = verdadero == falso;
// ! == -> operador de desigualdad
let desigualdad = verdadero != falso;
let dos = 2;
let textoDos = "2";
// = = -> operador de igualdad
// = = = -> operador de igualdad estricta
console.log(dos !== textoDos);
let minus = textoDos.toLowerCase();
let mayus = textoDos.toUpperCase();
