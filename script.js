// Hamburger Menu
const hamburger = document.querySelector(".hamburger");
const navbar = document.querySelector(".navbar");

hamburger.addEventListener("click", () => {
  navbar.classList.toggle("active");
  hamburger.classList.toggle("active");
});

// Dropdown Lingua
const langDropdown = document.querySelector(".lang-dropdown");
const langBtn = langDropdown.querySelector(".lang-btn");

langBtn.addEventListener("click", () => {
  langDropdown.classList.toggle("active");
});

const langOptions = document.querySelectorAll(".lang-menu li");
langOptions.forEach(option => {
  option.addEventListener("click", () => {
    langBtn.textContent = option.textContent + " ▼";
    langDropdown.classList.remove("active");
    alert("Lingua selezionata: " + option.dataset.lang);
  });
});