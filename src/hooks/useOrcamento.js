import { useState } from 'react'
import { estimator } from '../data/content'
import { formatarDinheiro } from '../utils/formatadores'

const opcoesIniciais = { type: 'site', pages: 5, extras: [], deadline: 'normal' }

// Guarda as escolhas do simulador e calcula o valor do orçamento
export function useOrcamento() {
  const [options, setOptions] = useState(opcoesIniciais)

  // valores calculados a partir do state a cada renderização
  const type = estimator.types.find((item) => item.id === options.type)
  const deadline = estimator.deadlines.find((item) => item.id === options.deadline)
  const selectedExtras = estimator.extras.filter((extra) => options.extras.includes(extra.id))

  const pagesPrice = (options.pages - 1) * estimator.pricePerPage
  const extrasPrice = selectedExtras.reduce((soma, extra) => soma + extra.price, 0)
  const subtotal = type.price + pagesPrice + extrasPrice
  const total = subtotal * deadline.multiplier

  function updateOption(name, value) {
    setOptions({ ...options, [name]: value })
  }

  function toggleExtra(id) {
    const extras = options.extras.includes(id)
      ? options.extras.filter((item) => item !== id)
      : [...options.extras, id]
    updateOption('extras', extras)
  }

  function reset() {
    setOptions(opcoesIniciais)
  }

  // texto que vai para o formulário de contato
  function montarMensagem() {
    const linhas = [
      `Tipo: ${type.label}`,
      `Páginas/telas: ${options.pages}`,
      `Extras: ${selectedExtras.map((extra) => extra.label).join(', ') || 'nenhum'}`,
      `Prazo: ${deadline.label}`,
      `Estimativa do site: ${formatarDinheiro(total)}`,
    ]
    return `Olá! Fiz uma simulação no site:\n${linhas.join('\n')}\n\n`
  }

  return {
    options,
    type,
    deadline,
    selectedExtras,
    pagesPrice,
    subtotal,
    total,
    updateOption,
    toggleExtra,
    reset,
    montarMensagem,
  }
}
