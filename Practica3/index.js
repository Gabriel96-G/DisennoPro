async function cargarDatos() {
  try {
    const respuestaComentarios = await fetch("https://jsonplaceholder.typicode.com/comments");
    const comentarios = await respuestaComentarios.json();

    const respuestaPosts = await fetch("https://jsonplaceholder.typicode.com/posts");
    const posts = await respuestaPosts.json();

    const respuestaUsuarios = await fetch("https://jsonplaceholder.typicode.com/users");
    const usuarios = await respuestaUsuarios.json();

    renderizar(comentarios.slice(0, 20), posts, usuarios);
  } catch (error) {
    console.error("Error cargando datos:", error);

    const lista = document.getElementById("lista");
    lista.innerHTML = `<p>Ocurrió un error al cargar los datos.</p>`;
  }
}

function renderizar(comentarios, posts, usuarios) {
  const lista = document.getElementById("lista");

  lista.innerHTML = comentarios
    .map(function (comentario) {
      return renderizarComentario(comentario, posts, usuarios);
    })
    .join("");
}

function renderizarComentario(comentario, posts, usuarios) {
  const post = posts.find(function (postActual) {
    return postActual.id === comentario.postId;
  });

  const usuario = post
    ? usuarios.find(function (usuarioActual) {
        return usuarioActual.id === post.userId;
      })
    : null;

  return `
    <div class="comentario">
      <p><strong>Comentario:</strong> ${comentario.body}</p>
      <p><strong>Email:</strong> ${comentario.email}</p>
      <p><strong>Post:</strong> ${post ? post.title : "Sin post"}</p>
      <p><strong>Autor:</strong> ${usuario ? usuario.name : "Desconocido"}</p>
    </div>
  `;
}

cargarDatos();