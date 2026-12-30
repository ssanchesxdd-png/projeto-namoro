export function initNao() {
  const btnNao = document.getElementById('btn-nao');
  const btnSim = document.getElementById('btn-sim');
  const msgFinal = document.getElementById('msg-final');
  const section = document.getElementById('pedido-final');

  if (!btnNao || !btnSim) return;

  // SEMPRE mostrar os botões no carregamento - limpar localStorage
  localStorage.removeItem('pedidoAceito');

  // Forçar visibilidade absoluta dos botões
  btnSim.style.display = 'inline-block';
  btnSim.style.visibility = 'visible';
  btnNao.style.display = 'inline-block';
  btnNao.style.visibility = 'visible';

  // Garantir que a mensagem final está escondida
  if (msgFinal) {
    msgFinal.classList.add('hidden');
    msgFinal.style.display = 'none';
  }

  function posicaoAleatoria() {
    if (!section) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const rectBtn = btnNao.getBoundingClientRect();
    const btnW = rectBtn.width || 100;
    const btnH = rectBtn.height || 40;
    const margem = 25;
    const maxX = Math.max(margem, vw - btnW - margem);
    const maxY = Math.max(margem, vh - btnH - margem);

    const x = Math.random() * (maxX - margem) + margem;
    const y = Math.random() * (maxY - margem) + margem;

    btnNao.style.position = 'absolute';
    btnNao.style.left = `${x}px`;
    btnNao.style.top = `${y}px`;
    btnNao.classList.add('btn-nao-mover');
  }

  // Inicializa em posição aleatória
  setTimeout(posicaoAleatoria, 500);

  // Reposiciona se a janela for redimensionada
  window.addEventListener('resize', posicaoAleatoria);

  // Desktop: foge quando o mouse se aproxima
  section.addEventListener('mousemove', (e) => {
    const rect = btnNao.getBoundingClientRect();
    const distX = Math.abs(e.clientX - (rect.left + rect.width / 2));
    const distY = Math.abs(e.clientY - (rect.top + rect.height / 2));

    if (distX < 120 && distY < 120) {
      posicaoAleatoria();
    }
  });

  // Desktop: foge ao tentar clicar
  btnNao.addEventListener('click', (e) => {
    e.preventDefault();
    posicaoAleatoria();
  });

  // Mobile: foge ao tocar
  btnNao.addEventListener('touchstart', (e) => {
    e.preventDefault();
    posicaoAleatoria();
  });

  // Botão SIM - mostrar mensagem final, não salvar no localStorage
  btnSim.addEventListener('click', () => {
    // Remover hidden e mostrar mensagem
    if (msgFinal) {
      msgFinal.classList.remove('hidden');
      msgFinal.style.display = 'block';
    }
    gsap.from('#msg-final', { duration: 1, y: 30, opacity: 0, ease: 'power3.out' });
    criarConfete();
  });
}

function criarConfete() {
  const cores = ['#64ffda', '#a8dadc', '#ffd700', '#ffffff'];
  const confeteEl = document.getElementById('confete');

  if (!confeteEl) return;

  for (let i = 0; i < 60; i++) {
    const particula = document.createElement('div');
    particula.style.position = 'absolute';
    particula.style.width = '8px';
    particula.style.height = '8px';
    particula.style.backgroundColor = cores[Math.floor(Math.random * cores.length)];
    particula.style.left = Math.random() * 100 + 'vw';
    particula.style.top = Math.random() * 100 + 'vh';
    particula.style.borderRadius = '50%';
    particula.style.pointerEvents = 'none';
    particula.style.opacity = '0';

    confeteEl.appendChild(particula);

    gsap.to(particula, {
      duration: Math.random() * 1.5 + 1,
      y: Math.random() * -300 - 100,
      x: (Math.random() - 0.5) * 200,
      opacity: Math.random(),
      scale: Math.random() * 1.5,
      ease: 'power1.out',
      repeat: -1,
      yoyo: true,
      delay: Math.random() * 0.5
    });
  }
}