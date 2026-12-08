// Mobile navigation
const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('#main-nav');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  nav.dataset.open = String(open);
}
menuButton.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
});
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => setMenu(false));
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});
window.matchMedia('(max-width: 640px)').addEventListener('change', () => setMenu(false));

// Gallery: thumbnails on desktop, dots and swipe on mobile.
const track = document.querySelector('#gallery-track');
const controls = [...document.querySelectorAll('[data-slide]')];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function markActive(index) {
  controls.forEach((button, i) => {
    if (i === index) button.setAttribute('aria-current', 'true');
    else button.removeAttribute('aria-current');
  });
}
controls.forEach(button => {
  button.addEventListener('click', () => {
    track.scrollTo({
      left: Number(button.dataset.slide) * track.clientWidth,
      behavior: reducedMotion.matches ? 'auto' : 'smooth'
    });
  });
});
track.addEventListener('scroll', () => {
  if (track.clientWidth) markActive(Math.round(track.scrollLeft / track.clientWidth));
}, { passive: true });

// Demo newsletter: validate without collecting or transmitting email addresses.
const form = document.querySelector('#newsletter');
const email = document.querySelector('#email');
const message = document.querySelector('#form-message');
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!email.validity.valid) {
    email.setAttribute('aria-invalid', 'true');
    message.textContent = email.validity.valueMissing
      ? 'Please enter your email address.'
      : 'Please enter a valid email address.';
    email.focus();
    return;
  }
  email.removeAttribute('aria-invalid');
  form.reset();
  message.textContent = 'Thanks! Your email is valid (demo only).';
});
email.addEventListener('input', () => {
  email.removeAttribute('aria-invalid');
  message.textContent = '';
});

const year = document.querySelector('[data-year]');
year.textContent = new Date().getFullYear();
