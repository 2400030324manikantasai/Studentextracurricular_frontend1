import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { signupUser } from "../services/portalService"

export default function Signup() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSignup = async () => {
    if (!name || !email || !password) {
      alert("Please fill all fields")
      return
    }

    setLoading(true)
    try {
      await signupUser(name.trim(), email.trim(), password)
      alert("Signup successful")
      navigate("/")
    } catch (err) {
      alert(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="signup-page">
      <section className="signup-card">
        <p className="eyebrow">Get Started</p>
        <h1>Create Student Account</h1>
        <p className="muted">
          Build your profile and enroll in events that match your interests.
        </p>

        <input
          className="input"
          type="text"
          placeholder="Full name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        <input
          className="input"
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        <input
          className="input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        <button className="btn btn--primary" onClick={handleSignup} disabled={loading}>
          {loading ? "Creating..." : "Create Account"}
        </button>

        <p className="muted auth-link-row">
          Already have an account? <Link to="/">Login</Link>
        </p>
      </section>
    </main>
  )
}