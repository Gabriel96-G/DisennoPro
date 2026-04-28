const listaEstudiantes = ["Bryan", "David", "Daniel", "Brandon", "Valentina"];

function obtenerEstudiante() {
  return listaEstudiantes[0];
}

// Definir función
function llenarLista() {
  let listaEstudiantesHTML = document.getElementById("lista-estudiantes");
  console.log(listaEstudiantesHTML);

  for (let i = 0; i < listaEstudiantes.length; i++) {
    // 1. Crear un elemento de HTML
    const nuevoElementoDeLista = document.createElement("li");
    // 2. Poner el contenido al elemento nuevo
    nuevoElementoDeLista.innerText = listaEstudiantes[i];
    // 3. Conecto el elemento nuevo, con algo que ya está en la página
    listaEstudiantesHTML.appendChild(nuevoElementoDeLista);
  }

  const nuevoLI = `
    <li>
      <div>
        <a>Perfil del estudiante</a>
        <p>Nombre estudiante: ${obtenerEstudiante()}</p>
      </div>
    </li>
  `;

  // // "Bryan" -> <li>Bryan</li>
  // const listaLI = `
  //   <li>Bryan</li>
  //   <li>David</li>
  //   <li>Daniel</li>
  //   <li>Brandon</li>
  //   <li>Valentina</li>
  // `;
  let contenido = "";
  listaEstudiantesHTML.innerHTML = listaEstudiantes
    .map(function (estudiante) {
      return `
        <li>
          <p>${estudiante}</p>
          <p>${attack}</p>
          <p></p>
        </li>
      `;
    })
    .join("");
}

window.onload = function () {
  // Cuando la página se terminé de cargar.
  // EJECUTE ESTO!!!
  llenarLista();
};
