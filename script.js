const root = document.documentElement;
const system = matchMedia('(prefers-color-scheme: dark)');
const theme = document.querySelector('#theme');
const menu = document.querySelector('#menu');
const links = document.querySelector('#links');

function syncTheme() {
  const dark = root.dataset.theme === 'dark' ||
    (root.dataset.theme !== 'light' && system.matches);
  root.classList.toggle('night', dark);
  theme.setAttribute('aria-label', dark ? 'Use light theme' : 'Use dark theme');
}
syncTheme();
system.addEventListener('change', syncTheme);
theme.addEventListener('click', () => {
  root.dataset.theme = root.classList.contains('night') ? 'light' : 'dark';
  syncTheme();
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
});

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  links.classList.toggle('open', open);
}
menu.addEventListener('click', () => setMenu(!links.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && links.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
