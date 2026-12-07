import { useState } from 'react'
import { brand, projectTypes } from '../data/content'
import './Contato.css'

const emptyForm = { name: '', email: '', phone: '', type: '', message: '' }
const MAX_MESSAGE = 500

// valida um campo e devolve a mensagem de erro (ou '' se estiver certo)
function validateField(name, value) {
  if (name === 'name' && !value.trim()) return 'Informe seu nome'
  if (name === 'email') {
    if (!value.trim()) return 'Informe seu email'
    if (!/^\S+@\S+\.\S+$/.test(value)) return 'Email inválido'
  }
  if (name === 'phone' && value && value.length < 14) return 'Telefone incompleto'
  if (name === 'message' && !value.trim()) return 'Conte um pouco sobre o projeto'
  return ''
}

// transforma "11987654321" em "(11) 98765-4321"
function formatPhone(value) {
  const digits = value.replace(/\D/g, '').slice(0, 11)
  if (digits.length <= 2) return digits
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`
}

export default function Contato({ budget }) {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [lastBudget, setLastBudget] = useState(null)

  // quando chega um orçamento novo do simulador, preenche o tipo e a mensagem
  if (budget !== lastBudget) {
    setLastBudget(budget)
    setForm({ ...form, type: budget.type, message: budget.message })
    setErrors({ ...errors, message: '' })
  }

  function handleChange(event) {
    const { name, value } = event.target
    const newValue = name === 'phone' ? formatPhone(value) : value
    setForm({ ...form, [name]: newValue })
    setSent(false)

    // se o campo já mostrava erro, revalida enquanto a pessoa corrige
    if (errors[name]) {
      setErrors({ ...errors, [name]: validateField(name, newValue) })
    }
  }

  // valida o campo quando a pessoa sai dele
  function handleBlur(event) {
    const { name, value } = event.target
    setErrors({ ...errors, [name]: validateField(name, value) })
  }

  function handleSubmit(event) {
    event.preventDefault()

    const newErrors = {}
    for (const field of Object.keys(form)) {
      const error = validateField(field, form[field])
      if (error) newErrors[field] = error
    }
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    // o site não tem servidor: abre o app de email do visitante com a mensagem pronta
    const subject = `Novo projeto - ${form.name}`
    const body = [
      `Nome: ${form.name}`,
      `Email: ${form.email}`,
      `Telefone: ${form.phone || '-'}`,
      `Tipo de projeto: ${form.type || '-'}`,
      '',
      form.message,
    ].join('\n')
    window.location.href = `mailto:${brand.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

    setSent(true)
    setForm(emptyForm)
  }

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
