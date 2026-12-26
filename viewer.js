// Opens a picture in a full-window viewer. Without JavaScript, the links open the image files.
const viewer = document.createElement('dialog');
viewer.className = 'viewer';
viewer.innerHTML = `
  <div class="viewer-bar">
    <p aria-live="polite"></p>
    <button type="button" class="size">Actual size</button>
    <button type="button" class="previous" aria-label="Previous picture">&#8249;</button>
    <button type="button" class="next" aria-label="Next picture">&#8250;</button>
    <button type="button" class="close">Close</button>
  </div>
  <div class="viewer-picture"><img alt=""></div>`;
document.body.append(viewer);

const picture = viewer.querySelector('img');
const caption = viewer.querySelector('p');
const size = viewer.querySelector('.size');
const area = viewer.querySelector('.viewer-picture');

// A picture that is on the page twice is in the list once.
const links = [...document.querySelectorAll('.zoom')];
const pictures = links.filter((link, i) => links.findIndex(other => other.href === link.href) === i);
let current = 0;
let opener;

const setActual = actual => {
  viewer.classList.toggle('actual', actual);
  size.textContent = actual ? 'Fit to window' : 'Actual size';
};

// The size button and the zoom cursor are only for a picture that is larger than the window.
const update = () => {
  if (viewer.classList.contains('actual')) return;
  const larger = picture.naturalWidth > picture.clientWidth + 1;
  size.hidden = !larger;
  viewer.classList.toggle('larger', larger);
};

const show = index => {
  current = (index + pictures.length) % pictures.length;
  const link = pictures[current];
  const alt = link.querySelector('img').alt;
  const text = link.closest('figure')?.querySelector('figcaption') ?? link.closest('.machine')?.querySelector('h2, h3');
  setActual(false);
  if (document.activeElement === size) viewer.querySelector('.close').focus();
  size.hidden = true;
  picture.removeAttribute('src');
  picture.src = link.href;
  picture.alt = alt;
  caption.textContent = `${current + 1} of ${pictures.length}${text ? ': ' + text.textContent : ''}`;
  viewer.setAttribute('aria-label', alt);
  update();
};

const toggle = () => {
  if (size.hidden) return;
  setActual(!viewer.classList.contains('actual'));
  update();
};

for (const link of links) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
    event.preventDefault();
    opener = link;
    viewer.showModal();
    viewer.querySelector('.close').focus();
    show(pictures.findIndex(other => other.href === link.href));
  });
}

// Left and Right change the picture. Up, Down, Shift+Left, and Shift+Right scroll one that is larger than the window.
viewer.addEventListener('keydown', event => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const x = { ArrowLeft: -1, ArrowRight: 1 }[event.key] ?? 0;
  const y = { ArrowUp: -1, ArrowDown: 1 }[event.key] ?? 0;
  if (!x && !y) return;
  event.preventDefault();
  if (x && !event.shiftKey) show(current + x);
  else area.scrollBy(x * 80, y * 80);
});

// Closing goes back to the last picture shown, or to the one that was clicked if the last one is on a hidden tab.
viewer.addEventListener('close', () => {
  const last = pictures[current];
  (opener.href !== last.href && last.checkVisibility({ visibilityProperty: true }) ? last : opener).focus();
});

picture.addEventListener('load', update);
picture.addEventListener('click', toggle);
size.addEventListener('click', toggle);
viewer.querySelector('.previous').addEventListener('click', () => show(current - 1));
viewer.querySelector('.next').addEventListener('click', () => show(current + 1));
viewer.querySelector('.close').addEventListener('click', () => viewer.close());
area.addEventListener('click', event => { if (event.target !== picture) viewer.close(); });
addEventListener('resize', () => { if (viewer.open) { setActual(false); update(); } });
