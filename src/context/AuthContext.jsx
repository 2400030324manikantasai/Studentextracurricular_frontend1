import { createContext, useContext, useMemo, useState } from "react"

const ROLES = { ADMIN: "admin" }
const SESSION_USER_KEY = "session_user"
const SESSION_ROLE_KEY = "session_role"

const AuthContext = createContext(null)

function readSession(key) {
  try {
    const raw = sessionStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function writeSession(key, value) {
  sessionStorage.setItem(key, JSON.stringify(value))
}

function clearSession(...keys) {
  keys.forEach((k) => sessionStorage.removeItem(k))
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUserState] = useState(
    readSession(SESSION_USER_KEY)
  )
  const [currentRole, setCurrentRole] = useState(
    readSession(SESSION_ROLE_KEY)
  )

  const loginStudent = (user) => {
    writeSession(SESSION_USER_KEY, user)
    clearSession(SESSION_ROLE_KEY)
    setCurrentUserState(user)
    setCurrentRole(null)
  }

  const loginAdmin = () => {
    clearSession(SESSION_USER_KEY)
    writeSession(SESSION_ROLE_KEY, ROLES.ADMIN)
    setCurrentUserState(null)
    setCurrentRole(ROLES.ADMIN)
  }

  const logout = () => {
    clearSession(SESSION_USER_KEY, SESSION_ROLE_KEY)
    setCurrentUserState(null)
    setCurrentRole(null)
  }

  // Allows Dashboard to update currentUser after registration
  const setCurrentUser = (user) => {
    writeSession(SESSION_USER_KEY, user)
    setCurrentUserState(user)
  }

  const value = useMemo(
    () => ({
      currentUser,
      currentRole,
      isAdmin: currentRole === ROLES.ADMIN,
      isStudentAuthenticated: Boolean(currentUser),
      loginStudent,
      loginAdmin,
      logout,
      setCurrentUser
    }),
    [currentRole, currentUser]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
