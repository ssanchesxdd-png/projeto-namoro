// Ponto de entrada da aplicação
import { initIntro } from './intro.js';
import { initMusic } from './music.js';
import { initNao } from './nope.js';
import { initPacto } from './pact.js';
import { initGaleria } from './gallery.js';
import { initScroll } from './utils/scroll.js';
import { initLazyImages } from './lazy-images.js';
import { initShare } from './share.js';
import { initSessao } from './utils/session.js';
import { initParticles } from './particles.js';

// Inicializa tudo quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
  initIntro();
  initMusic();
  initParticles();
  initNao();
  initPacto();
  initGaleria();
  initScroll();
  initLazyImages();
  initShare();
  initSessao();
});