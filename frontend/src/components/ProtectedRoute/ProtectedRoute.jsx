import { Navigate } from "react-router-dom"
import { useAuth } from "../../hooks/useAuth"

export default function ProtectedRoute({ children, rolesPermitidos }) {
  const { user } = useAuth()

  if (!user || (rolesPermitidos && !rolesPermitidos.includes(user.rol))) {
    return <Navigate to="/login" replace />
  }

  return children
}
