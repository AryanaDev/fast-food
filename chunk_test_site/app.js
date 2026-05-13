async function loadContent() {
  const response = await fetch("./data/content.json");
  if (!response.ok) throw new Error(`Content load failed: ${response.status}`);
  return response.json();
}

function renderFeatures(features) {
  const grid = document.querySelector("#feature-grid");
  grid.innerHTML = "";
  for (const feature of features) {
    const article = document.createElement("article");
    article.className = "card";
    article.innerHTML = `<h3>${feature.title}</h3><p>${feature.text}</p>`;
    grid.appendChild(article);
  }
}

function setStatus(message) {
  document.querySelector("#status-text").textContent = message;
}

loadContent()
  .then((content) => {
    document.querySelector("#site-name").textContent = content.site.name;
    document.querySelector("#tagline").textContent = content.site.tagline;
    renderFeatures(content.features);
    setStatus(`Loaded ${content.features.length} feature cards for ${content.site.year}.`);
  })
  .catch((error) => {
    setStatus(error.message);
  });

document.querySelector("#status-button").addEventListener("click", () => {
  const cards = document.querySelectorAll(".card").length;
  setStatus(`Page check complete. Rendered cards: ${cards}.`);
});
