const URLAPI = "https://v2.jokeapi.dev/joke/Any?lang=es";

const obtenerChiste = async () => {
  try {
    const response = await fetch(URLAPI);
    const data = await response.json();
    renderData(data);
  } catch (error) {
    console.error("Error al obtener el chiste:", error);
  }
};

function renderData(jokeData) {
  const container = document.getElementById("container");

  let contenido = "";


  if (jokeData.type === "single") {
    contenido = `<p class="joke">${jokeData.joke}</p>`;
  } else {
    contenido =
      `<p class="setup">${jokeData.setup}</p>
      <p class="delivery">${jokeData.delivery}</p>
    `;
  }

  container.innerHTML =
     `<article class="card">
      ${contenido}
    </article>`
 ;
}

document.getElementById("nuevoChiste").addEventListener("click", obtenerChiste);

obtenerChiste();