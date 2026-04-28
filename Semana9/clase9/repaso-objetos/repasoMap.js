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

function revisarSiValorExiste(objeto, atributo) {
  if (objeto === undefined) {
    return "";
  }

  // Esto podría ser undefined
  return objeto[atributo];
}

function renderizarHobbiesProfesor(hobbies) {
  if (hobbies === undefined) {
    return "";
  }

  if (!Array.isArray(hobbies)) {
    return "";
  }

  if (hobbies.length === 0) {
    return "";
  }

  const listaHobbies = hobbies.map(function (hobbyActual) {
    return `<li>${hobbyActual.nombre}</li>`;
  });

  const htmlHobbies = listaHobbies.join("");

  return `
    <p>Hobbies:</p>
    <ul>${htmlHobbies}</ul>
  `;
}

function renderizarProfesor(profesor) {
  if (profesor === undefined) {
    return "";
  }

  if (!profesor.nombre || !profesor.apellido) {
    return "";
  }

  return `
    <p>Nombre profesor: ${profesor.nombre} ${profesor.apellido}</p>
    ${renderizarHobbiesProfesor(profesor.hobbies)}
  `;
}

function renderizarCursos(cursos) {
  // Undefined, null, 0, "" son valores falsy. Es decir, se comportan como false en un contexto booleano.
  // [], {} son valores truthy. Es decir, se comportan como true en un contexto booleano.
  if (cursos === undefined) {
    return "";
  }

  const listaCursos = cursos.map(function (cursoActual) {
    // AQUÍ!!!!!! undefined.map no existe.
    // if (nombreCurso === undefined || calificacionCurso === undefined || profesorCurso === undefined) {
    //   return "";
    // }
    const nombreCurso = cursoActual.nombre; // undefined
    const calificacionCurso = cursoActual.calificacion;
    const profesorCurso = cursoActual.profesor; // undefined -> undefined.nombre
    return `
      <li>
        <p>Nombre del curso: ${nombreCurso}</p>
        <p>Calificación del curso: ${calificacionCurso}</p>
        ${renderizarProfesor(profesorCurso)}
        </p>
      </li>
    `;
  });

  const htmlCursos = listaCursos.join("");

  return htmlCursos;
}

window.onload = function () {
  /**
   * [
   *  "<li>...</li>",
   *  "<li>....</li>",
   *  "<li>...</li>"
   * ]
   */
  const listaLI = estudiantes.map(function (estudianteActual) {
    const nombreEstudiante = estudianteActual.nombre;
    const apellidoEstudiante = estudianteActual.apellido;
    const edadEstudiante = estudianteActual.edad;
    const cursosEstudiante = estudianteActual.cursos; // undefined

    return `
      <li>
        <p>Nombre: ${nombreEstudiante}</p>
        <p>Apellido: ${apellidoEstudiante}</p>
        <p>Edad: ${edadEstudiante}</p>
        <section>
          <h3>Cursos:</h3>
          <ul>${renderizarCursos(cursosEstudiante)}</ul>
        </section>
      </li>
    `;
  });

  const htmlLista = listaLI.join("");

  const lista = document.getElementById("lista");
  lista.innerHTML = htmlLista;
};
