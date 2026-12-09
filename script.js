console.log("Portfolio berhasil dijalankan!");
const menuLinks = document.querySelectorAll(".menu-link");
const sections = document.querySelectorAll("main section[id]");

function updateActiveMenu() {
  let visibleSection = null;
  let largestVisibleArea = 0;

  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    const visibleHeight = Math.max(
      0,
      Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0)
    );

    if (visibleHeight > largestVisibleArea) {
      largestVisibleArea = visibleHeight;
      visibleSection = section;
    }
  });

  if (!visibleSection) return;

  menuLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${visibleSection.id}`;
    link.classList.toggle("active", isActive);
  });
}

window.addEventListener("scroll", updateActiveMenu);
window.addEventListener("resize", updateActiveMenu);
window.addEventListener("load", updateActiveMenu);
