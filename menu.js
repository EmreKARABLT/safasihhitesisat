const mobileMenu = document.querySelector(".mobile-menu");

document.addEventListener("click", (event) => {
  if (mobileMenu.open && (!mobileMenu.contains(event.target) || event.target.closest("nav a"))) {
    mobileMenu.open = false;
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobileMenu.open) {
    mobileMenu.open = false;
    mobileMenu.querySelector("summary").focus();
  }
});
