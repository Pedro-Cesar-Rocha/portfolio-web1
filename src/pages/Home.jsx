import { useState } from 'react'
import Contato from '../sections/Contato'
import Inicio from '../sections/Inicio'
import Metodo from '../sections/Metodo'
import Orcamento from '../sections/Orcamento'
import Servicos from '../sections/Servicos'
import Sobre from '../sections/Sobre'

// Página inicial: junta as seções na ordem em que aparecem
export default function Home() {
  // o simulador manda o orçamento para cá, e a página repassa para o formulário de contato
  const [budget, setBudget] = useState(null)

  function handleBudgetRequest(type, message) {
    setBudget({ type, message })
    document.getElementById('contato').scrollIntoView()
  }

  return (
    <main>
      <Inicio />
      <Servicos />
      <Metodo />
      <Sobre />
      <Orcamento onRequest={handleBudgetRequest} />
      <Contato budget={budget} />
    </main>
  )
}
