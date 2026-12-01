import { Helmet } from "react-helmet"
import { Link } from "react-router-dom"
import { FaArrowLeft } from "react-icons/fa"
import styles from "./NotFound.module.css"

export default function NotFound() {
  return (
    <section className={styles.section}>
      <Helmet>
        <title>Página no encontrada</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <p className={styles.code}>404</p>
      <h1 className={styles.title}>Página no encontrada</h1>
      <p className={styles.text}>La página que buscás no existe o fue movida.</p>
      <Link className={styles.link} to="/">
        <FaArrowLeft aria-hidden="true" /> Volver al catálogo
      </Link>
    </section>
  )
}
