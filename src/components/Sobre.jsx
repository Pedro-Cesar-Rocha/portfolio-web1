import { about } from '../data/content'
import './Sobre.css'

export default function Sobre() {
  return (
    <section id="sobre" className="section">
      <div className="container about">
        <div className="about__photo">PR</div>

        <div>
          <h2 className="section__title">Sobre mim</h2>
          {about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  )
}
