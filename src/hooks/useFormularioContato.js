import { useState } from 'react'
import { brand } from '../data/content'
import { abrirEmail } from '../utils/email'
import { formatarTelefone } from '../utils/formatadores'
import { validarCampo, validarFormulario } from '../utils/validacao'

const formularioVazio = { name: '', email: '', phone: '', type: '', message: '' }

// Controla os campos, os erros e o envio do formulário de contato
export function useFormularioContato(budget) {
  const [form, setForm] = useState(formularioVazio)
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
    const newValue = name === 'phone' ? formatarTelefone(value) : value
    setForm({ ...form, [name]: newValue })
    setSent(false)

    // se o campo já mostrava erro, revalida enquanto a pessoa corrige
    if (errors[name]) {
      setErrors({ ...errors, [name]: validarCampo(name, newValue) })
    }
  }

  // valida o campo quando a pessoa sai dele
  function handleBlur(event) {
    const { name, value } = event.target
    setErrors({ ...errors, [name]: validarCampo(name, value) })
  }

  function handleSubmit(event) {
    event.preventDefault()

    const newErrors = validarFormulario(form)
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    const corpo = [
      `Nome: ${form.name}`,
      `Email: ${form.email}`,
      `Telefone: ${form.phone || '-'}`,
      `Tipo de projeto: ${form.type || '-'}`,
      '',
      form.message,
    ].join('\n')
    abrirEmail(brand.email, `Novo projeto - ${form.name}`, corpo)

    setSent(true)
    setForm(formularioVazio)
  }

  return { form, errors, sent, handleChange, handleBlur, handleSubmit }
}
