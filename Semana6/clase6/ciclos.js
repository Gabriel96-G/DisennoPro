let contador = 0;
let limite = 10;

// Si true, se ejecuta el bloque de código
// Contador = 10
while (contador < limite) {
  console.log(contador);
  contador++;
}

contador = 5;
limite = 3;

do {
  console.log("Hola");
} while (contador < limite);

// For
for (let i = 0; i < 10; i++) {
  console.log(i);
}
