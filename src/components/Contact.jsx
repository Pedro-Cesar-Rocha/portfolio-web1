import { useState } from 'react'
import { brand } from '../data/content'
import './Contact.css'

const emptyForm = { name: '', email: '', phone: '', message: '' }

function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Informe seu nome'
  if (!form.email.trim()) errors.email = 'Informe seu email'
  else if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = 'Email inválido'
  if (!form.message.trim()) errors.message = 'Conte um pouco sobre o projeto'
  return errors
}

// transforma "11987654321" em "(11) 98765-4321"
function formatPhone(value) {
  const digits = value.replace(/\D/g, '').slice(0, 11)
  if (digits.length <= 2) return digits
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`
}

export default function Contact() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setForm({ ...form, [name]: name === 'phone' ? formatPhone(value) : value })
  }

  function handleSubmit(event) {
    event.preventDefault()

    const newErrors = validate(form)
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    // o site não tem servidor: abre o app de email do visitante com a mensagem pronta
    const subject = `Novo projeto - ${form.name}`
    const body = `Nome: ${form.name}\nEmail: ${form.email}\nTelefone: ${form.phone}\n\n${form.message}`
    window.location.href = `mailto:${brand.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

    setSent(true)
    setForm(emptyForm)
  }

  return (
    <section id="contato" className="section section--soft">
      <div className="container contact">
        <h2 className="section__title">Vamos conversar?</h2>
        <p className="section__subtitle">
          Conte o que você precisa, mesmo que ainda seja só uma ideia. Respondo em até 2 dias úteis.
        </p>

        <form className="contact__form" onSubmit={handleSubmit} noValidate>
          <label>
            Nome *
            <input name="name" value={form.name} onChange={handleChange} />
            {errors.name && <span className="contact__error">{errors.name}</span>}
          </label>

          <label>
            Email *
            <input name="email" type="email" value={form.email} onChange={handleChange} />
            {errors.email && <span className="contact__error">{errors.email}</span>}
          </label>

          <label>
            Telefone
            <input
              name="phone"
              type="tel"
              placeholder="(00) 00000-0000"
              value={form.phone}
              onChange={handleChange}
            />
          </label>

          <label>
            Sobre o projeto *
            <textarea name="message" rows={5} value={form.message} onChange={handleChange} />
            {errors.message && <span className="contact__error">{errors.message}</span>}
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
