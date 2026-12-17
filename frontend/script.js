// ---------- Dark / light mode ----------
const root = document.documentElement;
const themeButton = document.getElementById("theme-toggle");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  themeButton.textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem("theme", theme);
}

applyTheme(localStorage.getItem("theme") || "light");

themeButton.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
});

// ---------- Live health check ----------
const pill = document.getElementById("status-pill");
const detail = document.getElementById("status-detail");

async function checkHealth() {
  pill.className = "pill pill-wait";
  pill.textContent = "Checking…";
  const start = performance.now();
  try {
    const response = await fetch("/health", { cache: "no-store" });
    const text = await response.text();
    const ms = Math.round(performance.now() - start);
    if (!response.ok) {
      throw new Error("status " + response.status);
    }
    pill.className = "pill pill-ok";
    pill.textContent = "● Healthy";
    detail.textContent =
      "GET /health returned " + response.status + ' "' + text + '" in ' + ms +
      " ms (checked at " + new Date().toLocaleTimeString() + ")";
  } catch (error) {
    pill.className = "pill pill-bad";
    pill.textContent = "● Unhealthy";
    detail.textContent = "Could not reach /health: " + error.message;
  }
}

document.getElementById("check-btn").addEventListener("click", checkHealth);
checkHealth();
setInterval(checkHealth, 30000);

// ---------- Clickable steps ----------
const stepInfo = {
  code: "You write the page (HTML, CSS, JavaScript) and an Nginx config file. This is the only part you edit by hand.",
  dockerfile: "The Dockerfile is the recipe: start from nginx:alpine, copy in the page and the config, and add a health check.",
  image: "docker build follows the recipe and produces an image, a read-only package that holds everything the server needs.",
  container: "docker run starts a container from the image. Port 8080 on your computer is mapped to port 80 inside it.",
  nginx: "Nginx receives your browser's request, finds the right file (or answers /health with OK), and sends it back."
};

const stepButtons = document.querySelectorAll(".step");
const infoBox = document.getElementById("step-info");

function showStep(name) {
  stepButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.step === name);
  });
  infoBox.textContent = stepInfo[name];
}

stepButtons.forEach((button) => {
  button.addEventListener("click", () => showStep(button.dataset.step));
});
showStep("code");

// ---------- Copy buttons ----------
document.querySelectorAll(".copy").forEach((button) => {
  button.addEventListener("click", async () => {
    const text = document.getElementById(button.dataset.target).textContent;
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = "Copied!";
    } catch (error) {
      button.textContent = "Copy failed";
    }
    setTimeout(() => { button.textContent = "Copy"; }, 1500);
  });
});