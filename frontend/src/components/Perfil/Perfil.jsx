import { startTransition } from "react"
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import { Helmet } from "react-helmet"
import { FaSignOutAlt } from "react-icons/fa"
import { useAuth } from "../../hooks/useAuth"
import styles from "./Perfil.module.css"

export default function Perfil() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    startTransition(() => {
      logout()
      navigate("/", { replace: true })
    })
    toast.success("Sesión cerrada.")
  }

  return (
    <section className={styles.section}>
      <Helmet>
        <title>Mi perfil</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className={styles.card}>
        <p className={styles.eyebrow}>MI PERFIL</p>
        <h2 className={styles.title}>¡Hola de nuevo, {user.email}!</h2>
        <p className={styles.rol}>
          Rol: <strong>{user.rol === "admin" ? "Administrador" : "Usuario"}</strong>
        </p>
        <button className={styles.button} type="button" onClick={handleLogout}>
          <FaSignOutAlt aria-hidden="true" />
          Cerrar Sesión
        </button>
      </div>
    </section>
  )
}
