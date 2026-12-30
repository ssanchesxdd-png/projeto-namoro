export function initScroll() {
  gsap.registerPlugin(ScrollTrigger);

  // Revela títulos das seções ao scroll
  gsap.utils.toArray('.section-title').forEach((titulo) => {
    gsap.from(titulo, {
      scrollTrigger: {
        trigger: titulo,
        start: 'top 80%',
        toggleClass: 'visible',
        once: true,
        invalidateOnRefresh: true
      },
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out'
    });
  });

  // Revela cards de referências
  gsap.utils.toArray('.card-ref').forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top 85%',
        toggleClass: 'visible',
        once: true,
        invalidateOnRefresh: true
      },
      y: 40,
      opacity: 0,
      duration: 0.8,
      delay: i * 0.15,
      ease: 'power2.out'
    });
  });

  // Revela itens da timeline (imagens + texto)
  gsap.utils.toArray('.timeline-item').forEach((item, i) => {
    gsap.from(item, {
      scrollTrigger: {
        trigger: item,
        start: 'top 80%',
        toggleClass: 'visible',
        once: true,
        invalidateOnRefresh: true
      },
      x: i % 2 === 0 ? -60 : 60,
      opacity: 0,
      duration: 0.9,
      ease: 'power2.out'
    });
  });

  // Efeito de revelação do texto da carta (typewriter simples)
  const textoCarta = document.getElementById('texto-carta');
  if (textoCarta) {
    ScrollTrigger.create({
      trigger: '#carta',
      start: 'top 60%',
      once: true,
      invalidateOnRefresh: true,
      onEnter: () => {
        gsap.to(textoCarta, {
          duration: 1,
          opacity: 1,
          ease: 'power2.out'
        });
      }
    });
  }

  // Efeito do pacto ao entrar na tela
  gsap.from('.pacto-card', {
    scrollTrigger: {
      trigger: '#pacto',
      start: 'top 70%',
      toggleClass: 'visible',
      once: true,
      invalidateOnRefresh: true
    },
    scale: 0.9,
    opacity: 0,
    duration: 0.8,
    ease: 'power2.out'
  });
}