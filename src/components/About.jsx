import { about } from '../data/content'
import './About.css'

export default function About() {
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
