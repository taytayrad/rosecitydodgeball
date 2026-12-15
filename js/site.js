// Mobile menu toggle. Without JS, the nav stays visible and wraps.
document.documentElement.classList.add("js");
const toggle = document.querySelector(".menu-toggle");
toggle?.addEventListener("click", () => {
  toggle.setAttribute("aria-expanded", toggle.getAttribute("aria-expanded") !== "true");
});
