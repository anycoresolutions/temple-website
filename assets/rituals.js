import { ceremonies } from "../data/ceremonies.js";

const dialog = document.querySelector(".ritual-dialog");
const scene = dialog.querySelector(".ritual-motion");
const sceneImage = new Image(520, 520);
sceneImage.alt = "";
scene.before(sceneImage);
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let selected;

// Coordinates locate the ritual objects in the square illustrations.
const scenes = {
  "Griha Pravesh": [
    [39, 62],
    [55, 61],
    [65, 65],
  ],
  "Satyanarayan Puja": [[89, 59]],
  Rudrabhishek: [
    [50, 30],
    [50, 30],
    [50, 30],
  ],
  "Ganesh Puja": [
    [31, 64],
    [59, 65],
    [73, 66],
  ],
  "Lakshmi Puja": [
    [17, 54],
    [83, 54],
    [50, 65],
  ],
  "Navagraha Puja": [23, 50, 77].flatMap((y) =>
    [26, 50, 74].map((x) => [x, y]),
  ),
  "Office Opening Puja": [
    [30, 53],
    [49, 55],
    [69, 52],
  ],
  "Vivah Puja": [
    [50, 76],
    [48, 78],
    [53, 78],
  ],
};

function playMoment() {
  scene.replaceChildren();
  if (reducedMotion.matches || !dialog.open) return;
  const effect = ceremonies[selected].effect;
  scenes[selected].forEach(([x, y], index) => {
    const mark = document.createElement("i");
    mark.className = "moment-" + effect;
    mark.style.left = x + "%";
    mark.style.top = y + "%";
    mark.style.animationDelay =
      index * (effect === "grains" ? 320 : 240) + "ms";
    scene.append(mark);
  });
}

function openRitual(link) {
  selected = link.dataset.puja;
  const info = ceremonies[selected];
  const image = link.closest("article").querySelector(".ceremony-art");
  sceneImage.src = image.src;
  dialog.querySelector("#ritual-name").textContent = selected;
  dialog.querySelector(".occasion").textContent = info.occasion;
  dialog.querySelector("figcaption").textContent = info.moment;
  for (const paragraph of dialog.querySelectorAll("[data-detail]")) {
    paragraph.textContent = info[paragraph.dataset.detail];
  }
  dialog.showModal();
  dialog.scrollTop = 0;
  playMoment();
}

for (const link of document.querySelectorAll(".services [data-puja]")) {
  if (!ceremonies[link.dataset.puja]) continue;
  const actions = document.createElement("div");
  actions.className = "ceremony-actions";
  const details = document.createElement("button");
  details.type = "button";
  details.textContent = "Puja details";
  details.setAttribute("aria-label", link.dataset.puja + " details");
  details.setAttribute("aria-haspopup", "dialog");
  details.addEventListener("click", () => openRitual(link));
  link.before(actions);
  actions.append(details, link);
}
dialog
  .querySelector("[data-close]")
  .addEventListener("click", () => dialog.close());
dialog.querySelector(".replay-scene").addEventListener("click", playMoment);
dialog.addEventListener("close", () => scene.replaceChildren());
reducedMotion.addEventListener("change", playMoment);
dialog.querySelector("a").addEventListener("click", () => {
  dialog.close();
  const form = document.querySelector("#enquire form");
  form.elements.puja.value = selected;
  form.querySelector("output").textContent = "";
  form.elements.namedItem("name").focus({ preventScroll: true });
});
