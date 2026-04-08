import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { ADMIN_CREDENTIALS } from "../config/admin"
import { useAuth } from "../context/AuthContext"
import { loginUser } from "../services/portalService"

export default function Login() {
  const [studentEmail, setStudentEmail] = useState("")
  const [studentPassword, setStudentPassword] = useState("")
  const [adminEmail, setAdminEmail] = useState("")
  const [adminPassword, setAdminPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const { loginAdmin, loginStudent } = useAuth()
  const navigate = useNavigate()

  const handleStudentLogin = async () => {
    setLoading(true)
    try {
      const user = await loginUser(studentEmail.trim(), studentPassword)
      loginStudent(user)
      navigate("/dashboard")
    } catch (err) {
      alert(err.message || "Invalid student credentials")
    } finally {
      setLoading(false)
    }
  }

  const handleAdminLogin = () => {
    if (
      adminEmail.trim() === ADMIN_CREDENTIALS.email &&
      adminPassword === ADMIN_CREDENTIALS.password
    ) {
      loginAdmin()
      navigate("/admin")
    } else {
      alert("Invalid admin credentials")
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-hero">
        <p className="eyebrow">Campus Activity Platform</p>
        <h1>Student Extracurricular Portal</h1>
        <p>
          A complete portal for students to discover events, register for
          activities, and for admins to manage events with participant details.
        </p>
      </section>

      <section className="auth-panels">
        <div className="auth-card">
          <h2>Student Login</h2>
          <p className="muted">Access your dashboard and register for events.</p>
          <input
            className="input"
            placeholder="Student email"
            value={studentEmail}
            onChange={(event) => setStudentEmail(event.target.value)}
          />
          <input
            className="input"
            type="password"
            placeholder="Password"
            value={studentPassword}
            onChange={(event) => setStudentPassword(event.target.value)}
          />
          <button className="btn btn--primary" onClick={handleStudentLogin} disabled={loading}>
            {loading ? "Logging in..." : "Continue as Student"}
          </button>
          <p className="muted auth-link-row">
            New student? <Link to="/signup">Create account</Link>
          </p>
        </div>

        <div className="auth-card auth-card--admin">
          <h2>Admin Login</h2>
          <p className="muted">Manage events and review participants.</p>
          <input
            className="input"
            placeholder="Admin email"
            value={adminEmail}
            onChange={(event) => setAdminEmail(event.target.value)}
          />
          <input
            className="input"
            type="password"
            placeholder="Password"
            value={adminPassword}
            onChange={(event) => setAdminPassword(event.target.value)}
          />
          <button className="btn btn--primary" onClick={handleAdminLogin}>
            Continue as Admin
          </button>
        </div>
      </section>
    </main>
  )
}