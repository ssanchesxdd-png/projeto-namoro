export function initIntro() {
  const intro = document.getElementById('intro');
  const btnComecar = document.getElementById('btn-comecar');
  const overlay = document.getElementById('overlay-transicao');

  // Animação de entrada da intro com GSAP
  gsap.from('.intro-content h1', {
    duration: 1.2,
    y: 40,
    opacity: 0,
    ease: 'power3.out',
    delay: 0.3
  });

  gsap.from('.intro-content p', {
    duration: 1.2,
    y: 40,
    opacity: 0,
    ease: 'power3.out',
    delay: 0.6
  });

  gsap.from('#btn-comecar', {
    duration: 1,
    y: 30,
    opacity: 0,
    ease: 'power3.out',
    delay: 0.9
  });

  // Ao clicar em Começar
  btnComecar.addEventListener('click', () => {
    // Ativa a música (se houver arquivo)
    try {
      window.dispatchEvent(new CustomEvent('musica:iniciar'));
    } catch (e) {
      console.log('Evento de música disparado');
    }

    // Anima a overlay de transição
    overlay.classList.remove('hidden');
    gsap.to(overlay, {
      duration: 0.8,
      opacity: 1,
      backgroundColor: 'rgba(7, 20, 38, 0.95)',
      ease: 'power2.inOut'
    });

    // Some a intro suavemente
    gsap.to(intro, {
      duration: 0.8,
      opacity: 0,
      ease: 'power2.inOut',
      onComplete: () => {
        intro.style.display = 'none';
        // Revela o resto da página
        document.body.style.overflow = 'auto';
        revelarConteudo();
      }
    });
  });
}

function revelarConteudo() {
  // Revela as seções conforme o scroll usando ScrollTrigger
  gsap.utils.toArray('.fade-in').forEach((element, i) => {
    gsap.to(element, {
      scrollTrigger: {
        trigger: element,
        start: 'top 85%',
        toggleClass: 'visible',
        once: true
      },
      opacity: 1,
      y: 0,
      duration: 0.8,
      delay: i * 0.1,
      ease: 'power2.out'
    });
  });
}