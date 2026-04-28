// https://pokeapi.co/api/v2/pokemon?limit=150
let selectJugador1;
let selectJugador2;

let pokemonJugador1;
let pokemonJugador2;

async function obtenerListaPokemon() {
  try {
    const respuesta = await fetch(
      "https://pokeapi.co/api/v2/pokemon?limit=5000",
    );
    const lista = await respuesta.json();

    return lista.results;
  } catch (error) {
    console.log("Error al obtener lista de pokemon.");
  }
}

function generarOpcionesListaPokemon(lista) {
  const listaPokemon = lista
    .map(function (pokemon) {
      const nombrePokemon = ponerPrimerLetraMayuscula(pokemon.name);
      return `
        <option value="${pokemon.url}">${nombrePokemon}</option>
    `;
    })
    .join("");

  selectJugador1.innerHTML = listaPokemon;
  selectJugador2.innerHTML = listaPokemon;
}

function ponerPrimerLetraMayuscula(texto) {
  return texto.charAt(0).toUpperCase() + texto.slice(1).toLowerCase();
}

async function cargarPokemon(url) {
  try {
    const respuesta = await fetch(url);
    const pokemon = await respuesta.json();

    return pokemon;
  } catch (error) {
    console.log("Error al cargar un pokemon con el url: ", url);
  }
}

window.onload = async function () {
  selectJugador1 = document.getElementById("pokemon-jugador-1");
  selectJugador2 = document.getElementById("pokemon-jugador-2");
  pokemonJugador1 = JSON.parse(localStorage.getItem("pokemonJugador1"));
  pokemonJugador2 = JSON.parse(localStorage.getItem("pokemonJugador2"));

  if (pokemonJugador1) {
    const img = document.getElementById("imagen-pokemon-jugador-1");

    img.src = pokemonJugador1.sprites["back_default"];
  }

  if (pokemonJugador2) {
    const img = document.getElementById("imagen-pokemon-jugador-2");
    img.src = pokemonJugador2.sprites["front_default"];
  }

  const lista = await obtenerListaPokemon();
  generarOpcionesListaPokemon(lista);

  // Se ejecuta cuando se cambia el dropdown (select)
  selectJugador1.addEventListener("change", async function (evento) {
    const pokemon = await cargarPokemon(evento.target.value);
    pokemonJugador1 = pokemon;
    localStorage.setItem("pokemonJugador1", JSON.stringify(pokemonJugador1));
    const img = document.getElementById("imagen-pokemon-jugador-1");

    img.src = pokemonJugador1.sprites["back_default"];
  });

  // Se ejecuta cuando se cambia el dropdown (select)
  selectJugador2.addEventListener("change", async function (evento) {
    const pokemon = await cargarPokemon(evento.target.value);
    pokemonJugador2 = pokemon;
    localStorage.setItem("pokemonJugador2", JSON.stringify(pokemonJugador2));
    const img = document.getElementById("imagen-pokemon-jugador-2");
    img.src = pokemonJugador2.sprites["front_default"];
  });
};
