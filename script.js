async function carregarMusicas() {
  const response = await fetch("../musicas.json");  
  const musicas = await response.json();
  return musicas;
}

function criarCard(musica) {
  const card = document.createElement("article");
  card.className = "card";

  card.innerHTML = `
    <h2>${musica.titulo}</h2>
    <p class="artista">${musica.artista}</p>
    <p><strong>Álbum:</strong> ${musica.album}</p>
    <p><strong>Ano:</strong> ${musica.ano}</p>
    <p><strong>Género:</strong> ${musica.genero}</p>
    <p><strong>País:</strong> ${musica.pais}</p>
    <p><strong>Idioma:</strong> ${musica.idioma}</p>
    <p class="tags"><strong>Tags:</strong> ${musica.tags.join(", ")}</p>
    <a href="${musica.link}" target="_blank" class="btn">Ouvir</a>
  `;
  return card;
}

function filtrarEMostrar(musicas, termo, genero) {
  const container = document.getElementById("musicasContainer");
  container.innerHTML = "";

  const termoLower = termo.toLowerCase();

  const filtradas = musicas.filter(m => {
    const matchTexto =
      m.titulo.toLowerCase().includes(termoLower) ||
      m.artista.toLowerCase().includes(termoLower);

    const matchGenero = genero ? m.genero === genero : true;

    return matchTexto && matchGenero;
  });

  if (filtradas.length === 0) {
    container.innerHTML = "<p>Nenhuma música encontrada.</p>";
    return;
  }

  filtradas.forEach(m => container.appendChild(criarCard(m)));
}

(async function init() {
  const musicas = await carregarMusicas();
  const searchInput = document.getElementById("searchInput");
  const genreFilter = document.getElementById("genreFilter");

  filtrarEMostrar(musicas, "", "");

  searchInput.addEventListener("input", () => {
    filtrarEMostrar(musicas, searchInput.value, genreFilter.value);
  });

  genreFilter.addEventListener("change", () => {
    filtrarEMostrar(musicas, searchInput.value, genreFilter.value);
  });
})();
