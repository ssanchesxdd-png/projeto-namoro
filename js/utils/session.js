/**
 * Backup e restauração da sessão do pedido de namoro.
 * Salva o progresso (Sim / pacto aceito) num arquivo JSON para evitar perder
 * tudo quando o navegador limpa o localStorage.
 */

const CHAVE_PEDIDO = 'pedidoAceito';
const CHAVE_PACTO = 'pactoAceito';

export function initSessao() {
  const btnExportar = document.getElementById('btn-exportar-sessao');
  const btnImportar = document.getElementById('btn-importar-sessao');
  const inputImportar = document.getElementById('input-importar-sessao');

  if (!btnExportar || !btnImportar || !inputImportar) return;

  btnExportar.addEventListener('click', exportarSessao);

  btnImportar.addEventListener('click', () => {
    inputImportar.value = '';
    inputImportar.click();
  });

  inputImportar.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) importarSessao(file);
  });
}

export function exportarSessao() {
  const dados = {
    pedidoAceito: localStorage.getItem(CHAVE_PEDIDO) === 'true',
    pactoAceito: localStorage.getItem(CHAVE_PACTO) === 'true',
    data: new Date().toISOString(),
  };

  const blob = new Blob([JSON.stringify(dados, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = 'backup-sessao-namoro.json';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);

  URL.revokeObjectURL(url);
}

export function importarSessao(file) {
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const dados = JSON.parse(e.target.result);

      if (dados.pedidoAceito === true) {
        localStorage.setItem(CHAVE_PEDIDO, 'true');
      }
      if (dados.pactoAceito === true) {
        localStorage.setItem(CHAVE_PACTO, 'true');
      }

      alert('Sessão restaurada com amor! 💙');
      location.reload();
    } catch (err) {
      alert('Arquivo de backup inválido. Tente novamente.');
    }
  };
  reader.readAsText(file);
}
