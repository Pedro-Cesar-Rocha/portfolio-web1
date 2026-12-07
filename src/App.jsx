import { useState } from 'react'
import Contato from './components/Contato'
import Inicio from './components/Inicio'
import Metodo from './components/Metodo'
import Navegacao from './components/Navegacao'
import Orcamento from './components/Orcamento'
import Rodape from './components/Rodape'
import Servicos from './components/Servicos'
import Sobre from './components/Sobre'

export default function App() {
  // o simulador manda o orçamento para cá, e o App repassa para o formulário de contato
  const [budget, setBudget] = useState(null)

  function handleBudgetRequest(type, message) {
    setBudget({ type, message })
    document.getElementById('contato').scrollIntoView()
  }

  return (
    <>
      <Navegacao />
      <main>
        <Inicio />
        <Servicos />
        <Metodo />
        <Sobre />
        <Orcamento onRequest={handleBudgetRequest} />
        <Contato budget={budget} />
      </main>
      <Rodape />
    </>
  )
}
