const STORAGE_KEY = "session"

const isExpired = (token) => {
  try {
    const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")
    const { exp } = JSON.parse(atob(payload))
    return exp * 1000 < Date.now()
  } catch {
    return true
  }
}

export const getSession = () => {
  try {
    const session = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return session && !isExpired(session.token) ? session : null
  } catch {
    return null
  }
}

export const saveSession = (session) =>
  localStorage.setItem(STORAGE_KEY, JSON.stringify(session))

export const clearSession = () => localStorage.removeItem(STORAGE_KEY)
