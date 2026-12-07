import { projectTypes } from '../data/content'
import { useFormularioContato } from '../hooks/useFormularioContato'
import './Contato.css'

const MAX_MESSAGE = 500

export default function Contato({ budget }) {
  const { form, errors, sent, handleChange, handleBlur, handleSubmit } = useFormularioContato(budget)

  const remaining = MAX_MESSAGE - form.message.length

  return (
    <section id="contato" className="section">
      <div className="container contact">
        <h2 className="section__title">Vamos conversar?</h2>
        <p className="section__subtitle">
          Conte o que você precisa, mesmo que ainda seja só uma ideia. Respondo em até 2 dias úteis.
        </p>

        <form className="contact__form" onSubmit={handleSubmit} noValidate>
          <div className="contact__row">
            <label>
              Nome *
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                onBlur={handleBlur}
                className={errors.name ? 'invalid' : ''}
              />
              {errors.name && <span className="contact__error">{errors.name}</span>}
            </label>

            <label>
              Email *
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                onBlur={handleBlur}
                className={errors.email ? 'invalid' : ''}
              />
              {errors.email && <span className="contact__error">{errors.email}</span>}
            </label>
          </div>

          <div className="contact__row">
            <label>
              Telefone
              <input
                name="phone"
                type="tel"
                placeholder="(00) 00000-0000"
                value={form.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                className={errors.phone ? 'invalid' : ''}
              />
              {errors.phone && <span className="contact__error">{errors.phone}</span>}
            </label>

            <label>
              Tipo de projeto
              <select name="type" value={form.type} onChange={handleChange}>
                <option value="">Selecione...</option>
                {projectTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
                <option value="Outro">Outro</option>
              </select>
            </label>
          </div>

          <label>
            Sobre o projeto *
            <textarea
              name="message"
              rows={6}
              maxLength={MAX_MESSAGE}
              value={form.message}
              onChange={handleChange}
              onBlur={handleBlur}
              className={errors.message ? 'invalid' : ''}
            />
            <span className="contact__info">
              {errors.message && <span className="contact__error">{errors.message}</span>}
              <span className={remaining < 50 ? 'contact__count contact__count--low' : 'contact__count'}>
                {remaining} caracteres restantes
              </span>
            </span>
          </label>

          <button type="submit" className="btn btn--primary">
            Enviar mensagem
          </button>

          {sent && <p className="contact__success">Seu app de email foi aberto com a mensagem pronta!</p>}
        </form>
      </div>
    </section>
  )
}
