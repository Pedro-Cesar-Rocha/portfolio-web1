import { hero } from '../data/content'
import './Hero.css'

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container">
        <h1>{hero.title}</h1>
        <p>{hero.subtitle}</p>

        <div className="hero__buttons">
          <a href="#contato" className="btn btn--primary">
            Vamos conversar
          </a>
          <a href="#servicos" className="btn">
            Ver serviços
          </a>
        </div>
      </div>
    </section>
  )
}
