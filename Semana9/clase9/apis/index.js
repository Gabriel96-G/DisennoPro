// https://jsonplaceholder.typicode.com/posts

async function obtenerPublicaciones() {
  const respuesta = await fetch("https://jsonplaceholder.typicode.com/posts");
  const publicaciones = await respuesta.json();
  console.log(publicaciones);
}

obtenerPublicaciones();
