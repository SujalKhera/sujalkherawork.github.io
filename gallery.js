const gallery = [...document.querySelectorAll('.gallery-link')];
const viewer = document.querySelector('.viewer');

if (viewer && typeof viewer.showModal === 'function' && gallery.length) {
  const preview = viewer.querySelector('img');
  const caption = viewer.querySelector('#viewer-caption');
  const original = viewer.querySelector('a');
  let currentIndex = 0;
  let previousFocus;

  function showImage(index) {
    currentIndex = (index + gallery.length) % gallery.length;
    const link = gallery[currentIndex];
    preview.src = link.href;
    preview.alt = link.querySelector('img').alt;
    caption.textContent = link.querySelector('figcaption').textContent;
    original.href = link.href;
    viewer.scrollTop = 0;
  }

  gallery.forEach((link, index) => {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      previousFocus = link;
      showImage(index);
      viewer.showModal();
    });
  });

  viewer.querySelector('[data-close]').addEventListener('click', () => viewer.close());
  viewer.querySelector('[data-previous]').addEventListener('click', () => showImage(currentIndex - 1));
  viewer.querySelector('[data-next]').addEventListener('click', () => showImage(currentIndex + 1));
  viewer.addEventListener('close', () => previousFocus?.focus({ preventScroll: true }));
  viewer.addEventListener('click', (event) => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') showImage(currentIndex - 1);
    if (event.key === 'ArrowRight') showImage(currentIndex + 1);
  });
}
