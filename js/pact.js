export function initPacto() {
  const btnPacto = document.getElementById('btn-pacto');
  const msgPacto = document.getElementById('msg-pacto');
  const textoPacto = document.getElementById('texto-pacto');

  if (!btnPacto || !msgPacto || !textoPacto) return;

  // SEMPRE esconder a mensagem no carregamento - limpar localStorage
  localStorage.removeItem('pactoAceito');

  // Garantir que a mensagem está escondida no início
  msgPacto.style.display = 'none';
  msgPacto.style.opacity = '0';

  // Mostrar o texto do pacto (inicialmente visível)
  textoPacto.style.display = 'block';
  textoPacto.style.opacity = '1';

  // Certificar que o botão está visível
  btnPacto.style.display = 'block';
  btnPacto.style.opacity = '1';

  // Evento de clique no botão do pacto
  btnPacto.addEventListener('click', () => {
    // Esconder o texto do pacto
    textoPacto.style.display = 'none';
    textoPacto.style.opacity = '0';

    // Mostrar a mensagem de aceito
    msgPacto.style.display = 'block';
    msgPacto.style.opacity = '1';

    // Animação GSAP
    gsap.to(msgPacto, {
      duration: 0.6,
      display: 'block',
      opacity: 1,
      y: -10,
      ease: 'power2.out'
    });

    // Mudar o texto do botão
    btnPacto.innerText = 'Aceito com amor 💙';
  });
}