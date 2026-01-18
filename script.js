// Année dynamique
document.getElementById('year').textContent = new Date().getFullYear();

// Menu mobile
const hamburger = document.getElementById('hamburger');
const menu = document.getElementById('menu');
hamburger.addEventListener('click', () => {
  menu.classList.toggle('open');
});

// Thème clair/sombre
const themeToggle = document.getElementById('themeToggle');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
let dark = localStorage.getItem('theme') ? localStorage.getItem('theme') === 'dark' : prefersDark;

function applyTheme() {
  document.documentElement.style.setProperty('--bg', dark ? '#0f1217' : '#f7f9fc');
  document.documentElement.style.setProperty('--bg-alt', dark ? '#141922' : '#ffffff');
  document.documentElement.style.setProperty('--text', dark ? '#e8ecf1' : '#0b1020');
  document.documentElement.style.setProperty('--muted', dark ? '#a9b3c1' : '#4b5563');
  document.documentElement.style.setProperty('--card', dark ? '#1a2130' : '#ffffff');
  document.documentElement.style.setProperty('--border', dark ? '#263043' : '#e5e7eb');
  themeToggle.textContent = dark ? '🌙' : '☀️';
}
applyTheme();

themeToggle.addEventListener('click', () => {
  dark = !dark;
  localStorage.setItem('theme', dark ? 'dark' : 'light');
  applyTheme();
});

// Validation simple du formulaire
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');

function setError(id, message) {
  const el = document.querySelector(`[data-error-for="${id}"]`);
  if (el) el.textContent = message || '';
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  let valid = true;
  setError('name', '');
  setError('email', '');
  setError('message', '');

  if (name.length < 2) { setError('name', 'Nom trop court.'); valid = false; }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) { setError('email', 'Email invalide.'); valid = false; }
  if (message.length < 10) { setError('message', 'Message trop court.'); valid = false; }

  if (!valid) {
    status.textContent = 'Merci de corriger les champs en rouge.';
    status.style.color = '#ff6b6b';
    return;
  }

  // Simulation d’envoi
  status.textContent = 'Message envoyé ! Je te réponds rapidement.';
  status.style.color = 'var(--accent)';
  form.reset();
});