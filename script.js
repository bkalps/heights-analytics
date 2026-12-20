const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#site-nav");

toggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});

nav?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle?.setAttribute("aria-expanded", "false");
  });
});

const backToTop = document.querySelector(".back-to-top");

if (backToTop) {
  backToTop.hidden = false;
  const updateBackToTop = () => {
    const show = window.scrollY > 400;
    backToTop.classList.toggle("visible", show);
    backToTop.tabIndex = show ? 0 : -1;
  };
  window.addEventListener("scroll", updateBackToTop, { passive: true });
  updateBackToTop();

  backToTop.addEventListener("click", () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  });
}
