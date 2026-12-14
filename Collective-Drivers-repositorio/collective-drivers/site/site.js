const desktopArtwork = document.getElementById("desktop-artwork");
const desktop = window.matchMedia("(min-width: 768px)");

async function loadDesktopArtwork() {
  if (desktopArtwork.dataset.loading) return;
  desktopArtwork.dataset.loading = "true";
  try {
    const response = await fetch("canva-layout.svg");
    if (!response.ok) throw new Error("The Canva artwork could not be loaded.");
    desktopArtwork.innerHTML = await response.text();
  } catch (error) {
    desktopArtwork.textContent = "The page artwork could not be loaded. Please reload the page.";
    delete desktopArtwork.dataset.loading;
    console.error(error);
  }
}

function scrollToSection() {
  const hash = window.location.hash.slice(1);
  if (!hash) return;
  const section = document.getElementById(desktop.matches ? `art-${hash}` : hash);
  section?.scrollIntoView();
}

function layoutChanged() {
  if (desktop.matches) loadDesktopArtwork();
  scrollToSection();
}

async function populateAgenda() {
  try {
    const response = await fetch("agenda.json");
    if (!response.ok) throw new Error("The agenda could not be loaded.");
    const agenda = await response.json();
    for (const slot of document.querySelectorAll("[data-agenda]")) {
      const [day, row, field] = slot.dataset.agenda.split("-");
      slot.textContent = agenda[day]?.[row]?.[field] ?? "";
    }
  } catch (error) {
    console.error(error);
  }
}

async function populateSiteLinks() {
  try {
    const response = await fetch("site-links.json");
    if (!response.ok) throw new Error("The site links could not be loaded.");
    const links = await response.json();
    for (const element of document.querySelectorAll("[data-site-link]")) {
      const target = links[element.dataset.siteLink]?.trim();
      if (!target) continue;
      const url = new URL(target, document.baseURI);
      if (!["http:", "https:"].includes(url.protocol)) continue;
      element.href = url.href;
      element.removeAttribute("aria-disabled");
    }
  } catch (error) {
    console.error(error);
  }
}

document.querySelector(".desktop-layout").addEventListener("click", (event) => {
  const anchor = event.target.closest('a[href^="#"]');
  if (anchor?.hash === window.location.hash) scrollToSection();
});

desktop.addEventListener("change", layoutChanged);
window.addEventListener("hashchange", scrollToSection);
layoutChanged();
populateAgenda();
populateSiteLinks();
