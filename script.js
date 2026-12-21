const menuToggle = document.getElementById("menuToggle");
const mainMenu = document.getElementById("mainMenu");
const menuLinks = document.querySelectorAll(".menu-link");
const sections = document.querySelectorAll("main section[id]");
const header = document.querySelector(".site-header");

function setMenuOpen(isOpen) {
  mainMenu.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Tutup navigasi" : "Buka navigasi");
  menuToggle.innerHTML = isOpen
    ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'
    : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(!mainMenu.classList.contains("open"));
});

menuLinks.forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("click", (event) => {
  if (!header.contains(event.target) && mainMenu.classList.contains("open")) {
    setMenuOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mainMenu.classList.contains("open")) {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

function updateActiveMenu() {
  if (!sections.length) return;
  const threshold = header.offsetHeight + 70;
  let current = sections[0].id;
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= threshold) current = section.id;
  });
  if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 5) {
    current = sections[sections.length - 1].id;
  }
  menuLinks.forEach((link) => {
    const active = link.getAttribute("href") === "#" + current;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

let scrollScheduled = false;
window.addEventListener("scroll", () => {
  if (scrollScheduled) return;
  scrollScheduled = true;
  requestAnimationFrame(() => {
    updateActiveMenu();
    scrollScheduled = false;
  });
}, { passive: true });

window.addEventListener("resize", () => {
  if (window.innerWidth > 900 && mainMenu.classList.contains("open")) setMenuOpen(false);
  updateActiveMenu();
});

document.getElementById("year").textContent = new Date().getFullYear();
window.addEventListener("load", updateActiveMenu);
updateActiveMenu();
