async function cargarDatos() {
  const [usersRes, postsRes, commentsRes] = await Promise.all([
    fetch("https://jsonplaceholder.typicode.com/users"),
    fetch("https://jsonplaceholder.typicode.com/posts"),
    fetch("https://jsonplaceholder.typicode.com/comments")
  ]);

  const users = await usersRes.json();
  const posts = await postsRes.json();
  const comments = await commentsRes.json();

  renderizar(users, posts, comments);
}

function renderizar(users, posts, comments) {
  const lista = document.getElementById("lista");

  lista.innerHTML = users.map(user => {
    const userPosts = posts.filter(p => p.userId === user.id);

    let maxComentarios = 0;
    let mejorPost = null;

    userPosts.forEach(post => {
      const cantidad = comments.filter(c => c.postId === post.id).length;

      if (cantidad > maxComentarios) {
        maxComentarios = cantidad;
        mejorPost = post;
      }
    });

    return `
      <div>
        <h3>${user.name}</h3>
        <p>Email: ${user.email}</p>
        <p>Teléfono: ${user.phone}</p>
        <p>Web: ${user.website}</p>
        <p>Posts: ${userPosts.length}</p>
        <p>Post más comentado: ${mejorPost ? mejorPost.title : "N/A"}</p>
        <p>Cantidad comentarios: ${maxComentarios}</p>
      </div>
      <hr/>
    `;
  }).join("");
}

cargarDatos();
