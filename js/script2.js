const toggle = document.getElementById('menu-toggle');
const navList = document.querySelector('nav ul');

toggle.addEventListener('click', () => {
    navList.classList.toggle('show');
});

function toggleMenu() {
    const nav = document.querySelector('nav');
    nav.classList.toggle('show');
}