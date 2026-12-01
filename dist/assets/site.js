document.documentElement.classList.add('enhanced');

const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!event.target.closest('.bar')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});

const switches = Array.from(document.querySelectorAll('.switches button'));
function selectEvent(active) {
  for (const button of switches) {
    const selected = button === active;
    document.getElementById(button.getAttribute('aria-controls')).inert = !selected;
    button.setAttribute('aria-pressed', String(selected));
  }
}
if (switches.length) {
  selectEvent(switches[0]);
  switches.forEach(button => button.addEventListener('click', () => selectEvent(button)));
}

const viewer = document.querySelector('.viewer');
const photos = Array.from(document.querySelectorAll('.photos a'));
let current = 0;
function showPhoto(index) {
  current = (index + photos.length) % photos.length;
  viewer.querySelector('img').src = photos[current].href;
}
photos.forEach((photo, index) => {
  photo.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    showPhoto(index);
    viewer.showModal();
  });
});
viewer.querySelector('.prev').addEventListener('click', () => showPhoto(current - 1));
viewer.querySelector('.next').addEventListener('click', () => showPhoto(current + 1));
viewer.querySelector('.close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showPhoto(current - 1);
  if (event.key === 'ArrowRight') showPhoto(current + 1);
});
