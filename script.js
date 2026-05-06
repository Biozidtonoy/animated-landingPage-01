const toggleBtn = document.querySelector('.menu-toggle');
const headerBtn = document.querySelector('.header-btns');
const navLinks = document.querySelector(".nav-links");

toggleBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

toggleBtn.addEventListener('click', () => {
    headerBtn.classList.toggle('active');
});