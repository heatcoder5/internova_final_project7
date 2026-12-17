import { useState } from 'react'
import Login from './components/Login.jsx'
import Register from './components/Register.jsx'

function App() {
  const [page, setPage] = useState('login')

  return (
    <main className="auth-page">
      <section className="form-panel">
        <a className="mobile-brand" href="#" aria-label="Jeevan home">
          <span className="brand-mark">j</span><span>jeevan<span className="brand-period">.</span></span>
        </a>
        {page === 'login' ? (
          <Login onSwitch={() => setPage('register')} />
        ) : (
          <Register onSwitch={() => setPage('login')} />
        )}
        <p className="form-legal">By continuing, you agree to our <a href="#terms">Terms</a> and <a href="#privacy">Privacy Policy</a>.</p>
      </section>
    </main>
  )
}

export default App
