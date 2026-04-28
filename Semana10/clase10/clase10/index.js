// https://jsonplaceholder.typicode.com/todos
// console.log("Hola mundo");

// // LLamo al API, desde aquí
// setTimeout(function () {
//   const contenedor = document.getElementById("contenedor-tareas");
//   console.log(contenedor.classList);
//   contenedor.classList.remove("onda-ta-bebe");

//   const contenedorCarga = document.getElementById("contenedor-carga");
//   contenedorCarga.classList.add("onda-ta-bebe");
// }, 5000);

async function obtenerTareasPorHacer() {
  try {
    const respuesta = await fetch("https://jsonplaceholder.typicode.com/todos");
    const tareasPorHacer = await respuesta.json();

    console.log(tareasPorHacer);
    return tareasPorHacer;
  } catch (e) {
    console.log("Error al obtener las tareas.");
  }
}

function renderizarTareas(tareas = []) {
  const listaHTML = document.getElementById("lista-tareas");
  // Solo si agrego cosas al HTML y no asigno.
  listaHTML.innerHTML = "";

  const listaLI = tareas
    .map(function (tarea) {
      const id = `${tarea.id}-${tarea.title}`;
      return `
      <li>
        <input type="checkbox" id="${id}" ${tarea.completed ? "checked" : ""}/>
        <label for="${id}">${tarea.title}</label>
      </li>
    `;
    })
    .join("");

  listaHTML.innerHTML = listaLI;

  const contenedorCarga = document.getElementById("contenedor-carga");
  contenedorCarga.classList.add("onda-ta-bebe");

  const contenedor = document.getElementById("contenedor-tareas");
  contenedor.classList.remove("onda-ta-bebe");
}

window.onload = async function () {
  const tareas = await obtenerTareasPorHacer();
  renderizarTareas(tareas);
  // Este código, sigue ejecutandose
  console.log("No se cayó...");
};
