export function initLazyImages() {
  const imagens = document.querySelectorAll('img[data-src]');

  if (imagens.length === 0) return;

  imagens.forEach((img) => {
    const src = img.getAttribute('data-src');

    if (src) {
      // Set src immediately and add loaded class
      // using a timeout to ensure the DOM updates properly
      img.src = src;
      img.removeAttribute('data-src');
      
      // Force reflow to ensure image loads
      img.offsetWidth;
      
      // Add loaded class after a brief delay
      // to ensure the transition/animation works correctly
      setTimeout(() => {
        img.classList.add('loaded');
      }, 100);
      
      // Fallback: ensure loaded class on load event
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