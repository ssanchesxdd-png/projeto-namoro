export function initShare() {
  const btnCompartilhar = document.getElementById('btn-compartilhar');
  if (!btnCompartilhar) return;

  const urlAtual = window.location.href;
  const mensagem = encodeURIComponent(
    'Aceita namorar comigo? 💘\n\nClique aqui para ver nossa história: ' + urlAtual
  );

  btnCompartilhar.addEventListener('click', () => {
    // Tenta WhatsApp primeiro
    const whatsappUrl = `https://wa.me/?text=${mensagem}`;
    const instagramUrl = `https://www.instagram.com/`;

    // Detecta mobile para abrir app nativo
    const isMobile = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );

    if (isMobile) {
      window.location.href = whatsappUrl;
    } else {
      // Desktop: abre em nova aba
      window.open(whatsappUrl, '_blank');
    }
  });
}