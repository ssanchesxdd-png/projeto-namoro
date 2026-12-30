export function initGaleria() {
  const imagens = document.querySelectorAll('.timeline-img img');
  const container = document.createElement('div');
  container.id = 'lightbox';
  container.style.cssText = `
    position: fixed;
    inset: 0;
    background: rgba(7, 20, 38, 0.95);
    display: none;
    align-items: center;
    justify-content: center;
    z-index: 2000;
    cursor: zoom-out;
  `;

  const imgLightbox = document.createElement('img');
  imgLightbox.style.cssText = 'max-width: 90vw; max-height: 90vh; object-fit: contain; border-radius: 12px;';
  container.appendChild(imgLightbox);
  document.body.appendChild(container);

  imagens.forEach((img) => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => {
      imgLightbox.src = img.src;
      container.style.display = 'flex';
      gsap.from(container, { duration: 0.4, opacity: 0 });
      gsap.from(imgLightbox, { duration: 0.6, scale: 0.5, opacity: 0, ease: 'back.out(1.7)' });
    });
  });

  container.addEventListener('click', () => {
    gsap.to(container, {
      duration: 0.3,
      opacity: 0,
      onComplete: () => { container.style.display = 'none'; }
    });
  });
}