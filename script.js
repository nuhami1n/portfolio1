// Toggle mobile menu
function toggleMenu() {
    document.querySelector(".nav-links").classList.toggle("show");
}

// Smooth scroll for nav
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();
        document
            .querySelector(link.getAttribute("href"))
            .scrollIntoView({ behavior: "smooth" });

        document.querySelector(".nav-links").classList.remove("show");
    });
});
