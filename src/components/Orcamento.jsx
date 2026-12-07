import { useState } from 'react'
import { estimator } from '../data/content'
import './Orcamento.css'

const initialOptions = { type: 'site', pages: 5, extras: [], deadline: 'normal' }

// formata um número como dinheiro: 1500 -> "R$ 1.500,00"
function formatMoney(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export default function Orcamento({ onRequest }) {
  const [options, setOptions] = useState(initialOptions)

  // os valores abaixo são calculados a partir do state a cada renderização
  const type = estimator.types.find((item) => item.id === options.type)
  const deadline = estimator.deadlines.find((item) => item.id === options.deadline)
  const selectedExtras = estimator.extras.filter((extra) => options.extras.includes(extra.id))

  const pagesPrice = (options.pages - 1) * estimator.pricePerPage
  const extrasPrice = selectedExtras.reduce((sum, extra) => sum + extra.price, 0)
  const subtotal = type.price + pagesPrice + extrasPrice
  const total = subtotal * deadline.multiplier

  function updateOption(name, value) {
    setOptions({ ...options, [name]: value })
  }

  function toggleExtra(id) {
    const extras = options.extras.includes(id)
      ? options.extras.filter((item) => item !== id)
      : [...options.extras, id]
    updateOption('extras', extras)
  }

  function handleRequest() {
    const lines = [
      `Tipo: ${type.label}`,
      `Páginas/telas: ${options.pages}`,
      `Extras: ${selectedExtras.map((extra) => extra.label).join(', ') || 'nenhum'}`,
      `Prazo: ${deadline.label}`,
      `Estimativa do site: ${formatMoney(total)}`,
    ]
    onRequest(type.label, `Olá! Fiz uma simulação no site:\n${lines.join('\n')}\n\n`)
  }

  return (
    <section id="orcamento" className="section section--soft">
      <div className="container">
        <h2 className="section__title">Simule seu orçamento</h2>
        <p className="section__subtitle">
          Escolha as opções e veja uma estimativa na hora. O valor final é combinado depois de
          uma conversa.
        </p>

        <div className="estimator">
          <div className="estimator__options">
            <fieldset>
              <legend>Tipo de projeto</legend>
              <div className="estimator__types">
                {estimator.types.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={options.type === item.id ? 'option option--active' : 'option'}
                    onClick={() => updateOption('type', item.id)}
                  >
                    {item.label}
                    <small>a partir de {formatMoney(item.price)}</small>
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend>
                Quantidade de páginas ou telas: <strong>{options.pages}</strong>
              </legend>
              <input
                type="range"
                min="1"
                max={estimator.maxPages}
                value={options.pages}
                onChange={(event) => updateOption('pages', Number(event.target.value))}
              />
            </fieldset>

            <fieldset>
              <legend>Funcionalidades extras</legend>
              {estimator.extras.map((extra) => (
                <label key={extra.id} className="estimator__check">
                  <input
                    type="checkbox"
                    checked={options.extras.includes(extra.id)}
                    onChange={() => toggleExtra(extra.id)}
                  />
                  {extra.label}
                  <span>+ {formatMoney(extra.price)}</span>
                </label>
              ))}
            </fieldset>

            <fieldset>
              <legend>Prazo</legend>
              <div className="estimator__deadlines">
                {estimator.deadlines.map((item) => (
                  <label key={item.id} className="estimator__check">
                    <input
                      type="radio"
                      name="deadline"
                      checked={options.deadline === item.id}
                      onChange={() => updateOption('deadline', item.id)}
                    />
                    {item.label}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          <aside className="estimator__summary">
            <h3>Resumo</h3>
            <ul>
              <li>
                {type.label} <span>{formatMoney(type.price)}</span>
              </li>
              {pagesPrice > 0 && (
                <li>
                  {options.pages - 1} páginas a mais <span>{formatMoney(pagesPrice)}</span>
                </li>
              )}
              {selectedExtras.map((extra) => (
                <li key={extra.id}>
                  {extra.label} <span>{formatMoney(extra.price)}</span>
                </li>
              ))}
              {deadline.multiplier > 1 && (
                <li>
                  Prazo urgente <span>{formatMoney(total - subtotal)}</span>
                </li>
              )}
            </ul>

            <p className="estimator__total">
              Total estimado
              <strong>{formatMoney(total)}</strong>
            </p>

            <button type="button" className="btn btn--primary" onClick={handleRequest}>
              Pedir este orçamento
            </button>
            <button type="button" className="estimator__reset" onClick={() => setOptions(initialOptions)}>
              Limpar escolhas
            </button>
          </aside>
        </div>
      </div>
    </section>
  )
}
