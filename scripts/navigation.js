const menuButton = document.getElementById('menuButton');
const nav = document.getElementById('primaryNav');

menuButton.addEventListener('click', () => {
    const isOpen =nav.classList.toggle('open');
    menuButton.classList.toggle("open");
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");   
});