async function cargarDatos() {
  const [photosRes, albumsRes, usersRes] = await Promise.all([
    fetch("https://jsonplaceholder.typicode.com/photos"),
    fetch("https://jsonplaceholder.typicode.com/albums"),
    fetch("https://jsonplaceholder.typicode.com/users")
  ]);

  const photos = await photosRes.json();
  const albums = await albumsRes.json();
  const users = await usersRes.json();

  renderizar(photos.slice(0, 24), albums, users);
}

function renderizar(photos, albums, users) {
  const lista = document.getElementById("lista");

  lista.innerHTML = photos.map(photo => {
    const album = albums.find(a => a.id === photo.albumId);
    const user = album ? users.find(u => u.id === album.userId) : null;

    return `
      <div class="card">
        <img src="${photo.thumbnailUrl}" />
        <p>${photo.title}</p>
        <p><strong>Álbum:</strong> ${album ? album.title : "Sin álbum"}</p>
        <p><strong>Usuario:</strong> ${user ? user.name : "Desconocido"}</p>
      </div>
    `;
  }).join("");
}

cargarDatos();

