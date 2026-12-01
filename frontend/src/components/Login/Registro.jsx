import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import { Helmet } from "react-helmet"
import { Spinner } from "react-bootstrap"
import { FaUserPlus } from "react-icons/fa"
import { useAuth } from "../../hooks/useAuth"
import { useConfirm } from "../../hooks/useConfirm"
import { getErrorMessage } from "../../services/api"
import styles from "./Login.module.css"

export default function Registro() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { signup } = useAuth()
  const { confirm } = useConfirm()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      setIsSubmitting(true)
      const user = await signup(email, password)
      toast.success(`Cuenta creada. ¡Bienvenido, ${user.email}!`)
      navigate("/")
    } catch (error) {
      if (error.status === 409) {
        const quiereLoguearse = await confirm({
          title: "Este correo ya está registrado",
          message: <p>¿Querés intentar iniciar sesión?</p>,
          confirmText: "Ir al login",
        })
        navigate(quiereLoguearse ? "/login" : "/")
      } else {
        console.error("Error en el registro:", error)
        toast.error(getErrorMessage(error))
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className={styles.section}>
      <Helmet>
        <title>Crear cuenta</title>
        <meta
          name="description"
          content="Registrate en React&Music y empezá a comprar instrumentos musicales."
        />
      </Helmet>
      <div className={styles.header}>
        <p className={styles.eyebrow}>MI CUENTA</p>
        <h2>Crear una nueva cuenta</h2>
      </div>

      <form className={styles.form} onSubmit={handleSubmit}>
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
          placeholder="Mínimo 6 caracteres"
          minLength={6}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button className={styles.button} type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <Spinner as="span" animation="border" size="sm" aria-hidden="true" />
          ) : (
            <FaUserPlus aria-hidden="true" />
          )}
          {isSubmitting ? "Registrando..." : "Registrarse"}
        </button>
      </form>

      <p className={styles.footer}>
        ¿Ya tenés una cuenta? <Link to="/login">Iniciá sesión</Link>
      </p>
    </section>
  )
}
