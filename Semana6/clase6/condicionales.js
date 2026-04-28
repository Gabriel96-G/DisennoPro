let edad = 18;

if (edad >= 18) {
  console.log("Es mayor de edad.");
} else if (edad >= 13) {
  console.log("Es un adolescente.");
} else {
  console.log("Es un niño.");
}

// Expresiones ternarias
let mensaje = edad >= 18 ? "Es mayor de edad." : "Es menor de edad.";
console.log(mensaje);

let dia = "Lunes";

switch (dia) {
  case "Lunes":
    console.log("Hoy es lunes.");
    break;
  case "Martes":
    console.log("Hoy es martes.");
    break;
  case "Miércoles":
    console.log("Hoy es miércoles.");
    break;
  default:
    console.log("No es un día válido.");
}
