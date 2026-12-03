// Remplacer la chaîne vide par l’adresse de contact spécifique de l’IPC.
const CONTACT_EMAIL = "";

const questionForm = document.querySelector("#questionForm");
const questionText = document.querySelector("#questionText");
const questionSubmit = document.querySelector("#questionSubmit");
const contactPending = document.querySelector("#contactPending");

if (CONTACT_EMAIL) {
  contactPending.hidden = true;
  questionForm.hidden = false;
  questionSubmit.disabled = false;
}

questionForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!CONTACT_EMAIL) return;

  const question = questionText.value.trim();
  const subject = "Question sur les textes relatifs à la fin de vie";
  const body = question || "Bonjour,\n\nJe souhaite poser une question générale sur les textes présentés sur le site.\n\n";
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

const mobileToc = document.querySelector(".mobile-toc");
const desktopLinks = [...document.querySelectorAll("#desktopToc a")];
const mobileLinks = [...document.querySelectorAll(".mobile-toc nav a")];
const tocLinks = [...desktopLinks, ...mobileLinks];
const tocSections = desktopLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

let pendingTocUpdate = false;
function updateToc() {
  if (pendingTocUpdate) return;
  pendingTocUpdate = true;
  window.requestAnimationFrame(() => {
    pendingTocUpdate = false;
    const active = tocSections.findLast((section) => section.getBoundingClientRect().top <= 90);
    tocLinks.forEach((link) => {
      if (active && link.hash === `#${active.id}`) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  });
}

mobileLinks.forEach((link) => link.addEventListener("click", () => { mobileToc.open = false; }));
mobileToc?.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobileToc.open) {
    mobileToc.open = false;
    mobileToc.querySelector("summary").focus();
  }
});
window.addEventListener("scroll", updateToc, { passive: true });
window.addEventListener("resize", updateToc);
updateToc();
