const navbar = document.querySelector('.navbar');
const menuToggle = navbar.querySelector('.navbar-toggle');
const menu = document.getElementById(menuToggle.getAttribute('aria-controls'));
navbar.classList.add('has-menu-toggle');

const inlineNavigation = window.matchMedia('(min-width: 768px)');

function setMenuOpen(isOpen) {
    navbar.classList.toggle('menu-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
}

menuToggle.addEventListener('click', () => {
    setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
});

menu.addEventListener('click', event => {
    if (event.target.closest('a')) setMenuOpen(false);
});

navbar.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navbar.classList.contains('menu-open')) {
        setMenuOpen(false);
        menuToggle.focus();
    }
});

inlineNavigation.addEventListener('change', event => {
    if (event.matches) setMenuOpen(false);
});