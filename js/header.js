const navbar = document.querySelector('.navbar');
const navbarToggle = document.querySelector('.navbar-toggle');
const navbarLinks = document.querySelectorAll('.navbar ul li a');

if (navbar && navbarToggle) {

    navbarToggle.addEventListener('click', () => {

        const isOpen = navbar.classList.toggle('menu-open');

        navbarToggle.setAttribute('aria-expanded', isOpen);

    });

    navbarLinks.forEach(link => {

        link.addEventListener('click', () => {

            navbar.classList.remove('menu-open');

            navbarToggle.setAttribute('aria-expanded', 'false');

        });

    });

}