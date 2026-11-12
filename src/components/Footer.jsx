import { brand } from '../data/content'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        © {year} {brand.name}. Todos os direitos reservados.
      </div>
    </footer>
  )
}
