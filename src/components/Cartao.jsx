// Cartão reutilizado nas seções de serviços e de método
export default function Cartao({ icon: Icon, title, text, number }) {
  return (
    <article className="card">
      <div className="card__icon">
        <Icon size={22} />
      </div>
      {number && <span className="card__number">Etapa {number}</span>}
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  )
}
