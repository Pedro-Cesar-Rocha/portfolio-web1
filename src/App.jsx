import Navegacao from './components/Navegacao'
import Rodape from './components/Rodape'
import Home from './pages/Home'

// Estrutura geral do site: barra do topo, página e rodapé
export default function App() {
  return (
    <>
      <Navegacao />
      <Home />
      <Rodape />
    </>
  )
}
