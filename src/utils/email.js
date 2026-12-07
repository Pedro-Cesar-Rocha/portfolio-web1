// O site não tem servidor: abre o app de email do visitante com a mensagem pronta
export function abrirEmail(destino, assunto, corpo) {
  window.location.href = `mailto:${destino}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`
}
