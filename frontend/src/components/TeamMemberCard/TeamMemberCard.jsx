import { FaLinkedin } from "react-icons/fa"
import styles from "./TeamMemberCard.module.css"

function TeamMemberCard({ member }) {
  const { nombre, rol, linkedinURL, fotoURL } = member

  return (
    <article className={styles.card}>
      <img
        src={fotoURL}
        alt={`Foto de ${nombre}`}
        className={styles.photo}
        loading="lazy"
      />
      <div className={styles.info}>
        <h3 className={styles.name}>{nombre}</h3>
        <p className={styles.role}>{rol}</p>
        <a
          className={styles.linkedin}
          href={linkedinURL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Perfil de LinkedIn de ${nombre} (se abre en otra pestaña)`}
        >
          <FaLinkedin className={styles.icon} aria-hidden="true" />
          LinkedIn
        </a>
      </div>
    </article>
  )
}

export default TeamMemberCard
