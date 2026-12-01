import { Form, InputGroup } from "react-bootstrap"
import { FaSearch, FaTimes } from "react-icons/fa"
import styles from "./SearchBar.module.css"

function SearchBar({ id = "search", value, onChange, placeholder, label }) {
  return (
    <Form role="search" onSubmit={(e) => e.preventDefault()}>
      <Form.Label htmlFor={id} visuallyHidden>
        {label ?? placeholder}
      </Form.Label>
      <InputGroup className={styles.group}>
        <InputGroup.Text className={styles.icon}>
          <FaSearch aria-hidden="true" />
        </InputGroup.Text>
        <Form.Control
          id={id}
          type="search"
          className={styles.input}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="off"
        />
        {value && (
          <button
            type="button"
            className={styles.clearButton}
            onClick={() => onChange("")}
            aria-label="Limpiar búsqueda"
          >
            <FaTimes aria-hidden="true" />
          </button>
        )}
      </InputGroup>
    </Form>
  )
}

export default SearchBar
