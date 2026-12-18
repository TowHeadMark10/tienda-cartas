const contenedor = document.querySelector("main");
const botones = document.querySelectorAll(".filtros button");
cartas.sort((a, b) => b.precio - a.precio);

function mostrarCartas(deporte) {
  contenedor.innerHTML = "";

  let lista = cartas;
  if (deporte !== "todos") {
    lista = cartas.filter((carta) => carta.deporte === deporte);
  }
  if (lista.length === 0) {
    contenedor.innerHTML = `<p class="vacio">Por ahora no hay cartas de este deporte. ¡Pregúntame por WhatsApp!</p>`;
    return;
  }

  lista.forEach((carta) => {
    let etiquetas = "";

    if (carta.numerada) {
      etiquetas += `<span>🔢 /${carta.numerada}</span>`;
    }
    if (carta.autografo) {
      etiquetas += `<span>✍️ Autógrafo</span>`;
    }
    if (carta.calificacion) {
      etiquetas += `<span>🏅 ${carta.calificacion}</span>`;
    }
    if (carta.patch) {
      etiquetas += `<span>🧵 Patch</span>`;
    }
    if (carta.rookie) {
      etiquetas += `<span>🌟 RC</span>`;
    }

    let imagenes = "";
    carta.fotos.forEach((foto) => {
      imagenes += `<img src="${foto}" alt="${carta.jugador} ${carta.serie}" />`;
    });

    let pista = "";
    if (carta.fotos.length > 1) {
      pista = `<span class="pista">↔ ${carta.fotos.length} fotos</span>`;
    }
    const mensaje = `Hola, me interesa la carta ${carta.jugador} ${carta.anio} ${carta.marca} ${carta.serie}`;
    const link = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
    contenedor.innerHTML += `
  <article class="carta">
    <div class="galeria">
      <div class="fotos">${imagenes}</div>
      ${pista}
    </div>
    <h2>${carta.jugador}</h2>
    <p class="detalle">${carta.anio} ${carta.marca} · ${carta.serie}</p>
    <div class="etiquetas">${etiquetas}</div>
    <p class="precio">$${carta.precio.toLocaleString("es-MX")} MXN</p>
    <a class="boton" href="${link}" target="_blank" rel="noopener">Lo quiero</a>
    </article>
    `;
  });
}

botones.forEach((boton) => {
  boton.addEventListener("click", () => {
    botones.forEach((b) => b.classList.remove("activo"));
    boton.classList.add("activo");
    mostrarCartas(boton.dataset.deporte);
  });
});

const visor = document.querySelector("#visor");
const visorFotos = document.querySelector("#visor-fotos");

contenedor.addEventListener("click", (evento) => {
  if (evento.target.tagName === "IMG") {
    const tira = evento.target.parentElement;
    visorFotos.innerHTML = tira.innerHTML;
    visor.showModal();

    const indice = Array.from(tira.children).indexOf(evento.target);
    visorFotos.scrollLeft = indice * visorFotos.clientWidth;
  }
});

visor.addEventListener("click", () => {
  visor.close();
});

mostrarCartas("todos");
