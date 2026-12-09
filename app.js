const contenedor = document.querySelector("main");

cartas.forEach((carta) => {
  let etiquetas = "";

  if (carta.numerada) {
    etiquetas += `<span>🔢 /${carta.numerada}</span>`;
  }
  if (carta.autografo) {
    etiquetas += `<span>✍️ Autógrafo</span>`;
  }
  if (carta.psa) {
    etiquetas += `<span>🏅 PSA ${carta.psa}</span>`;
  }
  contenedor.innerHTML += `
  <article class="carta">
    <img src="${carta.foto}" alt="${carta.jugador} ${carta.serie}" />
    <h2>${carta.jugador}</h2>
    <p class="detalle">${carta.anio} ${carta.marca} · ${carta.serie}</p>
    <div class="etiquetas">${etiquetas}</div>
    <p class="precio">$${carta.precio.toLocaleString("es-MX")} MXN</p>
    <a class="boton" href="#">Lo quiero</a>
    </article>
    `;
});
