const themeButton = document.getElementById("theme-button");
const main = document.querySelector("main");

themeButton.addEventListener("click", function () {
    main.classList.toggle("dark");
});
