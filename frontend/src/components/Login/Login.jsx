import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import { Helmet } from "react-helmet"
import { Spinner } from "react-bootstrap"
import { FaSignInAlt } from "react-icons/fa"
import { useAuth } from "../../hooks/useAuth"
import { getErrorMessage } from "../../services/api"
import styles from "./Login.module.css"

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()

    try {
      setIsSubmitting(true)
      const user = await login(email, password)
      toast.success(`¡Bienvenido, ${user.email}!`)
      navigate("/")
    } catch (error) {
      console.error("Error en el login:", error)
      toast.error(getErrorMessage(error))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className={styles.section}>
      <Helmet>
        <title>Iniciar sesión</title>
        <meta
          name="description"
          content="Ingresá a tu cuenta de React&Music para gestionar tus compras."
        />
      </Helmet>
      <div className={styles.header}>
        <p className={styles.eyebrow}>MI CUENTA</p>
        <h2>Iniciar Sesión</h2>
      </div>

      <form className={styles.form} onSubmit={handleLogin}>
        <label className={styles.label} htmlFor="email">
          Correo electrónico:
        </label>
        <input
          className={styles.input}
          id="email"
          type="email"
          placeholder="usuario@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <label className={styles.label} htmlFor="password">
          Contraseña:
        </label>
        <input
          className={styles.input}
          id="password"
          type="password"
          placeholder="Tu contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button className={styles.button} type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <Spinner as="span" animation="border" size="sm" aria-hidden="true" />
          ) : (
            <FaSignInAlt aria-hidden="true" />
          )}
          {isSubmitting ? "Ingresando..." : "Ingresar"}
        </button>
      </form>

      <p className={styles.footer}>
        ¿No tenés una cuenta? <Link to="/registro">Registrate aquí</Link>
      </p>
    </section>
  )
}
