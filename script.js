const toggle = document.querySelector('.theme-toggle');
const storedTheme = localStorage.getItem('portfolio-theme');

if (storedTheme === 'dark') {
  document.body.classList.add('dark');
}

toggle?.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  localStorage.setItem(
    'portfolio-theme',
    document.body.classList.contains('dark') ? 'dark' : 'light'
  );
});

const grid = document.querySelector('.flicker-grid');
if (grid) {
  let points = 0;
  setInterval(() => {
    points = (points + 1) % 2;
    grid.style.opacity = points ? '.48' : '.38';
  }, 1800);
}
