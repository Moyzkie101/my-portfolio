const statusDisplayKey = "portfolio.show401";
const statusHero = document.querySelector("[data-status-hero]");
const portfolioHero = document.querySelector("[data-portfolio-hero]");
const statusToggle = document.querySelector("#status-toggle");
const statusState = document.querySelector("[data-status-state]");
const statusMessage = document.querySelector("[data-status-message]");

function renderStatusDisplay() {
  let showStatus = true;

  try {
    showStatus = localStorage.getItem(statusDisplayKey) !== "off";
  } catch {
    if (statusToggle) {
      statusToggle.disabled = true;
      statusMessage.textContent = "Browser storage is unavailable. The 401 display is on.";
    }
  }

  if (statusHero) {
    statusHero.hidden = !showStatus;
    portfolioHero.hidden = showStatus;
  }

  if (statusToggle) {
    statusToggle.checked = showStatus;
    statusState.textContent = showStatus ? "On" : "Off";
  }
}

if (statusToggle) {
  statusToggle.disabled = false;
  statusToggle.addEventListener("change", () => {
    try {
      localStorage.setItem(statusDisplayKey, statusToggle.checked ? "on" : "off");
      statusMessage.textContent = "";
    } catch {
      statusMessage.textContent = "The setting could not be saved.";
    }
    renderStatusDisplay();
  });
}

window.addEventListener("pageshow", renderStatusDisplay);
window.addEventListener("storage", (event) => {
  if (event.key === statusDisplayKey || event.key === null) renderStatusDisplay();
});
renderStatusDisplay();
