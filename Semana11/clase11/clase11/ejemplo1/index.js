window.onload = function () {
  // Paso 1: Obtener el formulario
  const formulario = document.getElementById("formulario-contacto");
  // Esto no es necesario, es para ejemplificar un posible bug
  const button = document.getElementById("boton");

  // EL SUBMIT SIEMPRE SE ATAJA EN EL FORMULARIO
  // Paso 2: agregar event listener al form
  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const datos = new FormData(formulario);

    const objeto = Object.fromEntries(datos);
    console.log("Datos del formulario:", objeto);

    formulario.reset();
  });

  // EL SUBMIT NUNCA SE ATAJA EN EL BOTÓN
  button.addEventListener("submit", function (evento) {
    console.log("Dentro del evento del boton.");
  });
};

// function manejarSubmit() {

// }
