let estudiantes = [
  {
    nombre: "Luis",
    apellido: "Cascante",
    edad: 30,
    cursos: [
      {
        nombre: "Programación Web",
        calificacion: 95,
        profesor: {
          nombre: "Brandon",
          apellido: "Urroz",
          hobbies: [
            {
              nombre: "Programar",
            },
            {
              nombre: "Jugar videojuegos",
            },
            {
              nombre: "Warhammer",
            },
          ],
        },
      },
      {
        nombre: "Base de Datos",
        calificacion: 88,
        profesor: {
          nombre: "Bryan",
          apellido: "Morales",
          hobbies: [
            {
              nombre: "Cocinar",
            },
          ],
        },
      },
      {
        nombre: "Estructuras de Datos",
        calificacion: 92,
        profesor: {
          nombre: "Daniel",
          apellido: "Mendez",
          hobbies: [
            {
              nombre: "Leer",
            },
            {
              nombre: "Viajar",
            },
          ],
        },
      },
    ],
  },
  {
    nombre: "Ana",
    apellido: "García",
    edad: 25,
    cursos: [
      {
        nombre: "Programación Web",
        calificacion: 90,
      },
      {
        nombre: "Base de Datos",
        calificacion: 85,
      },
      {
        nombre: "Estructuras de Datos",
        calificacion: 87,
      },
    ],
  },
  {
    nombre: "Carlos",
    apellido: "Pérez",
    edad: 28,
    cursos: [
      {
        nombre: "Optimización numérica",
        calificacion: 92,
      },
      {
        nombre: "Algoritmos avanzados",
        calificacion: 89,
      },
      {
        nombre: "Inteligencia Artificial",
        calificacion: 94,
      },
    ],
  },
  {
    nombre: "María",
    apellido: "López",
    edad: 22,
  },
];

window.onload = function () {
  const lista = document.getElementById("lista");

  estudiantes.forEach(function (estudianteActual) {
    const nombreEstudiante = estudianteActual.nombre;
    const apellidoEstudiante = estudianteActual.apellido;
    const edadEstudiante = estudianteActual.edad;
    const cursosEstudiante = estudianteActual.cursos;

    const nodoLI = document.createElement("li");
    const nodoNombre = document.createElement("p");
    const nodoApellido = document.createElement("p");
    const nodoEdad = document.createElement("p");
    const nodoCursos = document.createElement("ul");

    nodoNombre.innerText = nombreEstudiante;
    nodoApellido.innerText = apellidoEstudiante;
    nodoEdad.innerText = edadEstudiante;

    nodoLI.appendChild(nodoNombre);
    nodoLI.appendChild(nodoApellido);
    nodoLI.appendChild(nodoEdad);

    lista.appendChild(nodoLI);
  });
};
