import { useState } from 'react'

function Register({ onSwitch }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [message, setMessage] = useState('')

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value })
    setMessage('')
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (formData.password !== formData.confirmPassword) {
      setMessage('Passwords do not match. Please check and try again.')
      return
    }

    setMessage('Your details look good — account creation is ready to connect.')
  }

  return (
    <div className="auth-content register-content">
      <div className="form-heading">
        <span className="eyebrow">A FRESH START</span>
        <h2>Create your account</h2>
        <p>Join Jeevan and make this space yours.</p>
      </div>

      <form className="auth-form" onSubmit={handleSubmit}>
        <label className="field">
          <span>Full name</span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Your name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </label>

        <label className="field">
          <span>Email address</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </label>

        <label className="field">
          <span>Password</span>
          <input
            type="password"
            name="password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            minLength={8}
            value={formData.password}
            onChange={handleChange}
            required
          />
        </label>

        <label className="field">
          <span>Confirm password</span>
          <input
            type="password"
            name="confirmPassword"
            autoComplete="new-password"
            placeholder="Enter your password again"
            minLength={8}
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />
        </label>

        <button className="submit-button" type="submit">
          Create account <span aria-hidden="true">→</span>
        </button>
        {message && <p className="form-message" role="status">{message}</p>}
      </form>

      <p className="switch-prompt">
        Already have an account? <button className="text-button switch-button" type="button" onClick={onSwitch}>Sign in</button>
      </p>
    </div>
  )
}

export default Register
