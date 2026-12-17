import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'

const empty = { name: '', email: '', phone: '', message: '' }

// Returns an object containing an error message for each invalid field
function validate({ name, email, phone, message }) {
  const errors = {}
  if (name.trim().length < 2) errors.name = 'Enter your name (at least 2 letters).'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Enter a valid email, like name@example.com.'
  if (!/^\+?\d{10,13}$/.test(phone.replace(/[\s-]/g, ''))) errors.phone = 'Enter a phone number with 10 to 13 digits.'
  if (message.trim().length < 10) errors.message = 'Write at least 10 characters.'
  return errors
}

export default function ContactForm() {
  const [params, setParams] = useSearchParams()
  const type = params.get('type') === 'appointment' ? 'appointment' : 'general'
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues({ ...values, [name]: value })
    setErrors({ ...errors, [name]: '' })
    setSuccess('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    // Frontend-only demo: nothing is sent to a server
    setSuccess(`Thank you, ${values.name.trim()}. Your details are valid. This is a demo, so nothing was sent. Please call us to confirm.`)
    setValues(empty)
  }

  const field = (name, label, inputType = 'text') => {
    const Tag = name === 'message' ? 'textarea' : 'input'
    return (
      <label>
        {label}
        <Tag
          name={name}
          value={values[name]}
          onChange={handleChange}
          {...(Tag === 'input' ? { type: inputType } : { rows: 4 })}
          aria-invalid={Boolean(errors[name])}
        />
        {errors[name] && <span className="error" role="alert">{errors[name]}</span>}
      </label>
    )
  }

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <label>
        Enquiry type
        <select value={type} onChange={(e) => setParams({ type: e.target.value }, { replace: true })}>
          <option value="general">General enquiry</option>
          <option value="appointment">Appointment enquiry</option>
        </select>
      </label>
      {field('name', 'Name')}
      {field('email', 'Email', 'email')}
      {field('phone', 'Phone number', 'tel')}
      {field('message', type === 'appointment' ? 'Preferred date, time and concern' : 'Message')}
      <button className="btn" type="submit">{type === 'appointment' ? 'Request appointment' : 'Send message'}</button>
      {success && <p className="success" role="status">{success}</p>}
    </form>
  )
}
