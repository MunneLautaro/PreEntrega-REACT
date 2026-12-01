import { Spinner } from "react-bootstrap"

export default function Loader({
  label = "Cargando...",
  minHeight = "50vh",
  light = false,
}) {
  return (
    <div
      className="d-flex flex-column justify-content-center align-items-center gap-3 py-4"
      style={{ minHeight }}
      role="status"
      aria-live="polite"
    >
      <Spinner
        animation="border"
        aria-hidden="true"
        style={{
          width: "3rem",
          height: "3rem",
          color: "var(--acento-principal)",
        }}
      />
      <span className={light ? "text-white-50" : "text-body-secondary"}>
        {label}
      </span>
    </div>
  )
}
