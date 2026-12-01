import { useState } from "react"
import { AuthContext } from "../contexts/AuthContext"
import { loginUser, registerUser } from "../services/authService"
import { clearSession, getSession, saveSession } from "../services/session"

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => getSession()?.user ?? null)

  const startSession = (session) => {
    saveSession(session)
    setUser(session.user)
    return session.user
  }

  const signup = async (email, password) =>
    startSession(await registerUser(email, password))

  const login = async (email, password) =>
    startSession(await loginUser(email, password))

  const logout = () => {
    clearSession()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
