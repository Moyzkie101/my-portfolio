const loader = document.querySelector(".page-loader");
const water = loader.querySelector(".page-loader__water");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const fillDuration = 1350;
const finishDuration = 250;
const waveSegments = 20;

let pageLoaded = document.readyState === "complete";
let startedAt;
let finishingAt;

window.addEventListener("load", () => {
  pageLoaded = true;
  if (reducedMotion.matches) loader.remove();
}, { once: true });

function drawWave(now) {
  if (reducedMotion.matches) {
    water.style.removeProperty("clip-path");
    if (pageLoaded) loader.remove();
    return;
  }

  startedAt ??= now;
  const elapsed = now - startedAt;
  const fillProgress = Math.min(elapsed / fillDuration, 1);
  if (pageLoaded && fillProgress === 1) finishingAt ??= now;

  const finishProgress = finishingAt === undefined ? 0 : Math.min((now - finishingAt) / finishDuration, 1);
  const surfaceHeight = 92 - 77 * fillProgress - 22 * finishProgress;
  const amplitude = 5 * (1 - finishProgress);
  const points = [];

  for (let segment = 0; segment <= waveSegments; segment += 1) {
    const position = segment / waveSegments;
    const wave = Math.sin(position * Math.PI * 3 - elapsed / 165);
    points.push(`${position * 100}% ${surfaceHeight + amplitude * wave}%`);
  }

  water.style.clipPath = `polygon(${points.join(", ")}, 100% 100%, 0 100%)`;

  if (finishProgress < 1) {
    requestAnimationFrame(drawWave);
    return;
  }

  loader.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, fill: "forwards" })
    .finished.then(() => loader.remove());
}

if (document.documentElement.dataset.view !== "controller") {
  requestAnimationFrame(drawWave);
}
