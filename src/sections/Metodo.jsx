import { steps } from '../data/content'
import Cartao from '../components/Cartao'

export default function Metodo() {
  return (
    <section id="metodo" className="section section--soft">
      <div className="container">
        <h2 className="section__title">Como trabalho</h2>
        <p className="section__subtitle">
          Todo projeto passa pelas mesmas quatro etapas, para você saber sempre o que vem a seguir.
        </p>

        <div className="grid">
          {steps.map((step, index) => (
            <Cartao
              key={step.title}
              number={index + 1}
              icon={step.icon}
              title={step.title}
              text={step.text}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
