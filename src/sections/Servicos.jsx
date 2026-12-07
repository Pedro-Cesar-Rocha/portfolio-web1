import { services } from '../data/content'
import Cartao from '../components/Cartao'

export default function Servicos() {
  return (
    <section id="servicos" className="section">
      <div className="container">
        <h2 className="section__title">Serviços</h2>
        <p className="section__subtitle">
          Soluções digitais do planejamento ao suporte, feitas em torno da rotina do seu negócio.
        </p>

        <div className="grid">
          {services.map((service) => (
            <Cartao key={service.title} icon={service.icon} title={service.title} text={service.text} />
          ))}
        </div>
      </div>
    </section>
  )
}
