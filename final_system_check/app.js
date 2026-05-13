async function loadStatus() {
  const statusEl = document.querySelector("#status");
  try {
    const response = await fetch("data/content.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    statusEl.textContent = `${data.englishStatus} — ${data.persianStatus}`;
  } catch (error) {
    statusEl.textContent = `Status load failed: ${error.message}`;
  }
}

loadStatus();
