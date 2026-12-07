import { useState } from 'react'
import About from './components/About'
import Contact from './components/Contact'
import Estimator from './components/Estimator'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Method from './components/Method'
import Nav from './components/Nav'
import Services from './components/Services'

export default function App() {
  // o simulador manda o orçamento para cá, e o App repassa para o formulário de contato
  const [budget, setBudget] = useState(null)

  function handleBudgetRequest(type, message) {
    setBudget({ type, message })
    document.getElementById('contato').scrollIntoView()
  }

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <Method />
        <About />
        <Estimator onRequest={handleBudgetRequest} />
        <Contact budget={budget} />
      </main>
      <Footer />
    </>
  )
}
