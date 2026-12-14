const form = document.querySelector("form");
const fields = form.elements;
const note = document.querySelector("#contact-note");
const result = document.querySelector("output");
const submit = form.querySelector("button");
let callbackEmail = "";

async function readData(filename) {
  const response = await fetch(new URL("../data/" + filename, import.meta.url));
  if (!response.ok) throw new Error("Could not load " + filename);
  return response.text();
}

// The coverage list has two columns. Quoted labels may contain commas or quotes.
async function loadRegions() {
  const rows = (await readData("regions.csv")).trim().split(/\r?\n/);
  const labels = rows
    .slice(1)
    .filter(Boolean)
    .map((row) => {
      const match = row.match(/^([\w-]+),("(?:[^"]|"")*"|[^",]+)$/);
      if (!match) throw new Error("Invalid region row");
      return match[2].replace(/^"|"$/g, "").replaceAll('""', '"');
    });
  for (const label of labels) fields.region.add(new Option(label, label));
  document.querySelectorAll(".coverage-summary").forEach((element) => {
    element.textContent = labels.join(" / ");
  });
}
loadRegions().catch(() => {
  note.textContent = "Coverage could not be loaded. Refresh to try again.";
});

async function connectChannels() {
  const config = JSON.parse(await readData("contact.json"));
  callbackEmail = config.callbackEmail.trim();
  for (const link of document.querySelectorAll("[data-channel]")) {
    const channel = link.dataset.channel;
    const number = config[channel]?.replace(/\D/g, "");
    if (number) {
      link.href =
        channel === "phone" ? "tel:+" + number : "https://wa.me/" + number;
    }
  }
  if (callbackEmail) {
    submit.textContent = "Prepare callback email";
    document.querySelector(".form-note").textContent =
      "Send the prepared email from your email app to request a callback.";
  }
}
connectChannels().catch(() => {
  note.textContent =
    "Contact settings could not be loaded. Preview mode is available.";
});

document.querySelectorAll("[data-channel]").forEach((link) => {
  link.addEventListener("click", () => {
    if (link.hash === "#contact-note") {
      note.textContent =
        (link.dataset.channel === "phone" ? "Calling" : "WhatsApp") +
        " will be available when the booking number is connected.";
    }
  });
});

document.querySelectorAll("[data-puja]").forEach((link) => {
  link.addEventListener("click", () => {
    fields.puja.value = link.dataset.puja;
    result.textContent = "";
  });
});

fields.phone.removeAttribute("pattern");
fields.phone.addEventListener("input", () => {
  const value = fields.phone.value.trim();
  const digits = value.replace(/\D/g, "");
  const valid =
    /^\+?[\d ()-]+$/.test(value) && digits.length >= 7 && digits.length <= 15;
  fields.phone.setCustomValidity(
    !value || valid
      ? ""
      : "Enter a phone number including the area or country code.",
  );
});
form.addEventListener("input", () => {
  result.textContent = "";
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const details = [
    "Ceremony: " + fields.puja.value,
    "Location: " +
      fields.locality.value.trim() +
      " (" +
      fields.region.value +
      ")",
    "Name: " + fields.namedItem("name").value.trim(),
    "Phone: " + fields.phone.value.trim(),
  ].join("\n");
  if (callbackEmail) {
    location.href =
      "mailto:" +
      encodeURIComponent(callbackEmail) +
      "?subject=Puja%20callback%20request&body=" +
      encodeURIComponent(details);
    result.textContent = "Send the request in your email app to finish.";
  } else {
    result.textContent =
      "Callback request preview\n" +
      details +
      "\nThis preview has not been sent.";
  }
});
const search = document.querySelector("#search");
search?.addEventListener("input", () => {
  let count = 0;
  for (const item of document.querySelectorAll("[data-service]")) {
    item.hidden = !item.textContent
      .toLowerCase()
      .includes(search.value.trim().toLowerCase());
    if (!item.hidden) count++;
  }
  document.querySelector("#match").textContent = count
    ? ""
    : "No ceremonies match. Try another name or enquire about another puja.";
});

// Only published business facts, customer-approved reviews and approved ad copy are shown.
async function loadContent() {
  const content = JSON.parse(await readData("content.json"));
  const query = new URLSearchParams(location.search);
  const term = query.get("utm_term") || query.get("hsa_kw");
  if (Object.hasOwn(content.campaignHeadlines, term)) {
    document.querySelector("h1").textContent = content.campaignHeadlines[term];
  }
  const guide = document.querySelector(".guide");
  function addSection(title, entries, tag) {
    if (!entries.length) return;
    const section = document.createElement("section");
    section.className = "section";
    const heading = document.createElement("h2");
    heading.textContent = title;
    section.append(heading);
    entries.forEach((text) => {
      const entry = document.createElement(tag);
      entry.textContent = text;
      section.append(entry);
    });
    guide.before(section);
  }
  addSection("About our service", content.businessFacts, "p");
  addSection(
    "From families",
    content.reviews.map((review) => review.quote + " — " + review.name),
    "blockquote",
  );
}
loadContent().catch(() => {});

if ("IntersectionObserver" in window) {
  const entrance = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("art-in-view");
          entrance.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.2 },
  );
  document
    .querySelectorAll(".ceremony-art, .step-portrait, .enquiry-heading img")
    .forEach((image) => entrance.observe(image));
}

import "./rituals.js";
