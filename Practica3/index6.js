async function cargarDatos() {
  const [albumsRes, photosRes, usersRes] = await Promise.all([
    fetch("https://jsonplaceholder.typicode.com/albums"),
    fetch("https://jsonplaceholder.typicode.com/photos"),
    fetch("https://jsonplaceholder.typicode.com/users")
  ]);

  const albums = await albumsRes.json();
  const photos = await photosRes.json();
  const users = await usersRes.json();

  renderizar(albums.slice(0, 5), photos, users);
}

function renderizar(albums, photos, users) {
  const lista = document.getElementById("lista");

  lista.innerHTML = albums.map(album => {
    const user = users.find(u => u.id === album.userId);
    const fotos = photos.filter(p => p.albumId === album.id);

    return `
      <div class="album">
        <h2>${album.title}</h2>
        <p><strong>Usuario:</strong> ${user ? user.name : "Desconocido"}</p>
        <div class="fotos">
          ${fotos.map(f => `
            <div>
              <img src="${f.thumbnailUrl}" />
              <p>${f.title}</p>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }).join("");
}

cargarDatos();
