import { Navigate } from "react-router-dom"
import { useAuth } from "../../context/AuthContext"

export function StudentRoute({ children }) {
  const { isStudentAuthenticated } = useAuth()

  if (!isStudentAuthenticated) {
    return <Navigate to="/" replace />
  }

  return children
}

export function AdminRoute({ children }) {
  const { isAdmin } = useAuth()

  if (!isAdmin) {
    return <Navigate to="/" replace />
  }

  return children
}
