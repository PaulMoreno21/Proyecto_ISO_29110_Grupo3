const toggle = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('iso-guia-theme');
function applyTheme(theme) {
  const dark = theme === 'dark';
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  if (!toggle) return;
  toggle.setAttribute('aria-checked', String(dark));
  toggle.querySelector('.theme-toggle-label').textContent = dark ? 'Modo oscuro' : 'Modo claro';
}
applyTheme(savedTheme === 'dark' ? 'dark' : 'light');
toggle?.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('iso-guia-theme', nextTheme);
  applyTheme(nextTheme);
});