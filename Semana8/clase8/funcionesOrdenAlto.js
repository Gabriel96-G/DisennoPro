// function saludar(sacarNombre) {
//   console.log("Hola", sacarNombre());
// }

// function obtenerNombre() {
//   return "Luis";
// }

// saludar(obtenerNombre);

// // For of

const listaEstudiantes = ["Bryan", "David", "Daniel", "Brandon", "Valentina"];
const estudiante1 = {
  nombre: "Luis",
  apellido: "Cascante",
};

// for (estudiante of listaEstudiantes) {
//   console.log(estudiante);
// }

// for (estudiante in estudiante1) {
//   console.log(estudiante1[estudiante]);
// }

// Funciones de orden alto
// For each llama función por cada elemento, PERO NO DEVUELVE NADA
listaEstudiantes.forEach(function (i) {
  console.log(i);
});

function aprobarEstudiante(nombreEstudiante) {
  return `${nombreEstudiante} Aprobó el curso.`;
}

// Tranforma un arreglo, en otro arreglo
const listaAprobados = listaEstudiantes.map(function (nombreEstudiante) {
  return `${nombreEstudiante} Aprobó el curso.`;
});

console.log(listaAprobados);

function mapTropicalizado(foo) {
  let nuevoArreglo = [];
  for (let i = 0; i < listaEstudiantes.length; i++) {
    const estudiante = listaEstudiantes[i];
    const resultado = foo(estudiante);

    nuevoArreglo.push(resultado);
  }

  return nuevoArreglo;
}

mapTropicalizado(aprobarEstudiante);

function forEachTropicalizado(foo) {
  for (let i = 0; i < listaEstudiantes.length; i++) {
    const estudiante = listaEstudiantes[i];
    foo(estudiante);
  }
}
