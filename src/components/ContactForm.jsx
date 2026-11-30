import { useState } from 'react'

const MESSAGE_MAX = 300
const EMPTY = { name: '', email: '', message: '' }

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Name is required.'
  if (!values.email.trim()) errors.email = 'Email is required.'
  else if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) errors.email = 'Enter a valid email address.'
  if (!values.message.trim()) errors.message = 'Message is required.'
  return errors
}

// React-controlled form (Week 13 Monday): every field is state; a valid submit logs the data to the console.
export default function ContactForm() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sentTo, setSentTo] = useState(null)

  function handleChange(e) {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: name === 'message' ? value.slice(0, MESSAGE_MAX) : value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    console.log('Contact form submitted:', { ...values, name: values.name.trim(), email: values.email.trim() })
    setSentTo(values.name.trim())
    setValues(EMPTY)
  }

  if (sentTo) {
    return (
      <div role="status">
        <h3>Thank you, {sentTo}!</h3>
        <p>Your message was logged to the browser console (this demo has no server).</p>
        <button type="button" className="button ghost" onClick={() => setSentTo(null)}>
          Send another message
        </button>
      </div>
    )
  }

  const a11y = (name) => ({
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
  })
  const error = (name) =>
    errors[name] ? (
      <p id={`contact-${name}-error`} className="error small">
        {errors[name]}
      </p>
    ) : null

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Contact form" className="contact-form">
      <div className="field">
        <label htmlFor="contact-name">Name</label>
        <input id="contact-name" name="name" value={values.name} onChange={handleChange} autoComplete="name" {...a11y('name')} />
        {error('name')}
      </div>
      <div className="field">
        <label htmlFor="contact-email">Email</label>
        <input
          id="contact-email"
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          autoComplete="email"
          {...a11y('email')}
        />
        {error('email')}
      </div>
      <div className="field">
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          maxLength={MESSAGE_MAX}
          value={values.message}
          onChange={handleChange}
          {...a11y('message')}
        />
        <p className={MESSAGE_MAX - values.message.length < 30 ? 'count low' : 'count'} aria-live="polite">
          {values.message.length} / {MESSAGE_MAX}
        </p>
        {error('message')}
      </div>
      <button type="submit" className="button">
        Send message
      </button>
    </form>
  )
}
