import { estimator } from '../data/content'
import { useOrcamento } from '../hooks/useOrcamento'
import { formatarDinheiro } from '../utils/formatadores'
import './Orcamento.css'

export default function Orcamento({ onRequest }) {
  const {
    options,
    type,
    deadline,
    selectedExtras,
    pagesPrice,
    subtotal,
    total,
    updateOption,
    toggleExtra,
    reset,
    montarMensagem,
  } = useOrcamento()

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
                    <small>a partir de {formatarDinheiro(item.price)}</small>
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
                  <span>+ {formatarDinheiro(extra.price)}</span>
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
                {type.label} <span>{formatarDinheiro(type.price)}</span>
              </li>
              {pagesPrice > 0 && (
                <li>
                  {options.pages - 1} páginas a mais <span>{formatarDinheiro(pagesPrice)}</span>
                </li>
              )}
              {selectedExtras.map((extra) => (
                <li key={extra.id}>
                  {extra.label} <span>{formatarDinheiro(extra.price)}</span>
                </li>
              ))}
              {deadline.multiplier > 1 && (
                <li>
                  Prazo urgente <span>{formatarDinheiro(total - subtotal)}</span>
                </li>
              )}
            </ul>

            <p className="estimator__total">
              Total estimado
              <strong>{formatarDinheiro(total)}</strong>
            </p>

            <button
              type="button"
              className="btn btn--primary"
              onClick={() => onRequest(type.label, montarMensagem())}
            >
              Pedir este orçamento
            </button>
            <button type="button" className="estimator__reset" onClick={reset}>
              Limpar escolhas
            </button>
          </aside>
        </div>
      </div>
    </section>
  )
}
