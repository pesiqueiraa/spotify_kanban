function formatarStreams(n) {
  if (n >= 1e9) return (n / 1e9).toFixed(1) + "B";
  return Math.round(n / 1e6) + "M";
}

function atualizarContadores() {
  ["ouvir", "gostei", "nao-gostei"].forEach(id => {
    const n = document.getElementById("cards-" + id).children.length;
    document.getElementById("cnt-" + id).textContent = n;
  });
}

function criarCard(musica) {
  const card = document.createElement("div");
  card.className = "card";
  card.draggable = true;
  card.dataset.id = musica.id;

  card.innerHTML = `
    <div class="card-nome">${musica.nome}</div>
    <div class="card-artista">${musica.artista}</div>
    <div class="card-streams">${formatarStreams(musica.streams)} streams</div>
  `;

  card.addEventListener("dragstart", e => {
    e.dataTransfer.setData("text/plain", card.dataset.id);
    setTimeout(() => card.classList.add("dragging"), 0);
  });

  card.addEventListener("dragend", () => {
    card.classList.remove("dragging");
  });

  return card;
}

function setupColunas() {
  document.querySelectorAll(".coluna-cards").forEach(zona => {
    const coluna = zona.parentElement;

    zona.addEventListener("dragover", e => {
      e.preventDefault();
      coluna.classList.add("drag-over");
    });

    zona.addEventListener("dragleave", e => {
      if (!e.relatedTarget || !coluna.contains(e.relatedTarget)) {
        coluna.classList.remove("drag-over");
      }
    });

    zona.addEventListener("drop", e => {
      e.preventDefault();
      coluna.classList.remove("drag-over");
      const id = e.dataTransfer.getData("text/plain");
      const card = document.querySelector(`.card[data-id="${id}"]`);
      if (card) {
        zona.appendChild(card);
        atualizarContadores();
      }
    });
  });
}

function setupZoomPan() {
  const viewport = document.getElementById("viewport");
  const board    = document.getElementById("kanban");

  let scale = 1, tx = 0, ty = 0;
  let panning = false, startX, startY;

  function applyTransform() {
    board.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
    board.style.transformOrigin = "top left";
  }

  viewport.addEventListener("wheel", e => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.1 : -0.1;
    scale = Math.max(0.4, Math.min(2, scale + delta));
    applyTransform();
  }, { passive: false });

  viewport.addEventListener("mousedown", e => {
    if (e.target.closest(".card")) return;
    panning = true;
    startX = e.clientX - tx;
    startY = e.clientY - ty;
    viewport.classList.add("panning");
  });

  window.addEventListener("mousemove", e => {
    if (!panning) return;
    tx = e.clientX - startX;
    ty = e.clientY - startY;
    applyTransform();
  });

  window.addEventListener("mouseup", () => {
    panning = false;
    viewport.classList.remove("panning");
  });
}

d3.csv("../data/spotify-2023.csv").then(function(raw) {
  const musicas = raw
    .map((d, i) => ({
      id:      i,
      nome:    d["track_name"],
      artista: d["artist(s)_name"],
      streams: +d["streams"]
    }))
    .filter(d => !isNaN(d.streams) && d.streams > 0)
    .sort((a, b) => b.streams - a.streams)
    .map((d, i) => ({ ...d, id: i }));

  const colOuvir = document.getElementById("cards-ouvir");
  musicas.forEach(m => colOuvir.appendChild(criarCard(m)));

  setupColunas();
  atualizarContadores();
  setupZoomPan();
});