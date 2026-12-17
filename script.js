const body = document.body;
const menuButton = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const themeButton = document.querySelector('.theme-toggle');
const cursorGlow = document.querySelector('.cursor-glow');

const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'light') {
  body.classList.add('light-theme');
  themeButton.setAttribute('aria-pressed', 'true');
}

themeButton.addEventListener('click', () => {
  const lightTheme = body.classList.toggle('light-theme');
  themeButton.setAttribute('aria-pressed', String(lightTheme));
  localStorage.setItem('portfolio-theme', lightTheme ? 'light' : 'dark');
});

function setMenuOpen(open) {
  mobileMenu.classList.toggle('open', open);
  menuButton.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  mobileMenu.setAttribute('aria-hidden', String(!open));
  body.classList.toggle('menu-open', open);
}

menuButton.addEventListener('click', () => setMenuOpen(!mobileMenu.classList.contains('open')));

document.querySelectorAll('.mobile-menu a').forEach((link) => {
  link.addEventListener('click', () => setMenuOpen(false));
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobileMenu.classList.contains('open')) {
    setMenuOpen(false);
    menuButton.focus();
  }
});
window.matchMedia('(min-width: 761px)').addEventListener('change', (event) => {
  if (event.matches) setMenuOpen(false);
});

const revealElements = document.querySelectorAll('.reveal, .reveal-up');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.13 });
revealElements.forEach((element) => observer.observe(element));

const filters = document.querySelectorAll('.filter-button');
const projects = document.querySelectorAll('.project-card');
filters.forEach((filter) => {
  filter.addEventListener('click', () => {
    filters.forEach((button) => button.classList.remove('active'));
    filter.classList.add('active');
    const selection = filter.dataset.filter;
    projects.forEach((project) => {
      const show = selection === 'all' || project.dataset.category.includes(selection);
      project.classList.toggle('is-hidden', !show);
    });
  });
});

const navLinks = [...document.querySelectorAll('.desktop-nav a')];
const sections = [...document.querySelectorAll('main section[id]')];
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    }
  });
}, { rootMargin: '-40% 0px -50% 0px' });
sections.forEach((section) => navObserver.observe(section));

window.addEventListener('pointermove', (event) => {
  if (window.matchMedia('(pointer: fine)').matches) {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
  }
});

