export function initMusic() {
  const btnMusica = document.getElementById('btn-musica');
  const musica = document.getElementById('audio-musica');

  // Cria o elemento de áudio dinamicamente se não existir no HTML
  let audio;
  if (musica) {
    audio = musica;
  } else {
    audio = new Audio();
    audio.id = 'audio-musica';
    // ATENÇÃO: renomeie o arquivo abaixo para o nome exato da sua música
    // Ex: 'assets/audio/MUSICALIA.mp3' ou 'assets/audio/MUSICALIA.m4a'
    audio.src = 'assets/audio/MUSICALIA.mp3';
    audio.loop = true;
    audio.preload = 'auto';
    document.body.appendChild(audio);
  }

  let tocando = false;

  // Escuta o evento disparado pelo botão "Começar"
  window.addEventListener('musica:iniciar', () => {
    iniciarMusica();
  });

  // Controle manual do botão de som
  btnMusica.addEventListener('click', () => {
    if (tocando) {
      pausarMusica();
    } else {
      iniciarMusica();
    }
  });

  async function iniciarMusica() {
    try {
      await audio.play();
      tocando = true;
      btnMusica.classList.add('playing');
      btnMusica.setAttribute('aria-label', 'Pausar música');
    } catch (err) {
      console.log('Navegador bloqueou áudio automático. Interação do usuário necessária.');
      // Se bloqueado, tenta novamente no próximo clique do botão
    }
  }

  function pausarMusica() {
    audio.pause();
    tocando = false;
    btnMusica.classList.remove('playing');
    btnMusica.setAttribute('aria-label', 'Ativar música');
  }

  // Exibe o botão de música com pequena animação após 2 segundos
  setTimeout(() => {
    gsap.to(btnMusica, {
      duration: 0.8,
      opacity: 1,
      scale: 1,
      ease: 'power2.out'
    });
  }, 2000);
}