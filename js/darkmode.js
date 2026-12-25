const checkbox = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('theme');
const theme = savedTheme === 'light' ? 'light' : 'dark';

document.documentElement.dataset.theme = theme;

if (checkbox) {
  checkbox.checked = theme === 'light';
  checkbox.addEventListener('change', () => {
    const nextTheme = checkbox.checked ? 'light' : 'dark';
    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem('theme', nextTheme);
  });
}

document.querySelectorAll('.profile').forEach((profile) => {
  profile.addEventListener('click', () => {
    const name = profile.querySelector('figcaption')?.textContent.trim();
    const image = profile.querySelector('img')?.getAttribute('src');

    if (!name || !image) return;

    localStorage.setItem('perfilAtivoNome', name);
    localStorage.setItem('perfilAtivoImagem', new URL(image, document.baseURI).href);
  });
});
