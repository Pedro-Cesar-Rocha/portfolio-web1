// Valida um campo do formulário de contato.
// Devolve a mensagem de erro, ou '' se o valor estiver certo.
export function validarCampo(nome, valor) {
  if (nome === 'name' && !valor.trim()) return 'Informe seu nome'
  if (nome === 'email') {
    if (!valor.trim()) return 'Informe seu email'
    if (!/^\S+@\S+\.\S+$/.test(valor)) return 'Email inválido'
  }
  if (nome === 'phone' && valor && valor.length < 14) return 'Telefone incompleto'
  if (nome === 'message' && !valor.trim()) return 'Conte um pouco sobre o projeto'
  return ''
}

// Valida todos os campos e devolve um objeto só com os que têm erro
export function validarFormulario(form) {
  const erros = {}
  for (const campo of Object.keys(form)) {
    const erro = validarCampo(campo, form[campo])
    if (erro) erros[campo] = erro
  }
  return erros
}
