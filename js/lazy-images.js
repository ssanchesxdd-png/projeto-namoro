export function initLazyImages() {
  const imagens = document.querySelectorAll('img[data-src]');

  if (imagens.length === 0) return;

  imagens.forEach((img) => {
    const src = img.getAttribute('data-src');

    if (src) {
      img.src = src;
      img.removeAttribute('data-src');

      img.addEventListener(
        'load',
        () => {
          img.classList.add('loaded');
        },
        { once: true }
      );
    }
  });
}