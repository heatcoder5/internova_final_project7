import { useState } from 'react'

function Login({ onSwitch }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setMessage('You’re all set — login is ready to connect to your account.')
  }

  return (
    <div className="auth-content">
      <div className="form-heading">
        <span className="eyebrow">WELCOME BACK</span>
        <h2>Sign in to your space</h2>
        <p>Pick up right where you left off.</p>
      </div>

      <form className="auth-form" onSubmit={handleSubmit}>
        <label className="field">
          <span>Email address</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>

        <label className="field">
          <span>Password</span>
          <input
            type="password"
            name="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </label>

        <div className="form-options">
          <label className="check-option">
            <input type="checkbox" name="remember" />
            <span>Remember me</span>
          </label>
          <button className="text-button" type="button" onClick={() => setMessage('Password reset is available once account services are connected.')}>
            Forgot password?
          </button>
        </div>

        <button className="submit-button" type="submit">
          Sign in <span aria-hidden="true">→</span>
        </button>
        {message && <p className="form-message" role="status">{message}</p>}
      </form>

      <p className="switch-prompt">
        New to Jeevan? <button className="text-button switch-button" type="button" onClick={onSwitch}>Create an account</button>
      </p>
    </div>
  )
}

export default Login
