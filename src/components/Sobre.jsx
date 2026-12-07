import { ExternalLink } from 'lucide-react'
import { about, socialLinks } from '../data/content'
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

          <div className="about__links">
            {socialLinks.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="btn">
                {link.label}
                <ExternalLink size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
