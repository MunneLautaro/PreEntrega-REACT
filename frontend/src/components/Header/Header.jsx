import styles from "./Header.module.css"
import { Link, NavLink } from "react-router-dom"
import { Container, Nav, Navbar } from "react-bootstrap"
import {
  FaBars,
  FaBoxOpen,
  FaHome,
  FaShoppingCart,
  FaSignInAlt,
  FaTicketAlt,
  FaUserCircle,
} from "react-icons/fa"
import { useCart } from "../../hooks/useCart"
import { useAuth } from "../../hooks/useAuth"

export default function Header() {
  const { getCartQuantity } = useCart()
  const { user } = useAuth()
  const totalItems = getCartQuantity()

  const links = [
    { to: "/", label: "Home", icon: FaHome, end: true },
    ...(user?.rol === "admin"
      ? [
          { to: "/addProduct", label: "Gestión de Productos", icon: FaBoxOpen },
          { to: "/admin/cupones", label: "Cupones", icon: FaTicketAlt },
        ]
      : []),
    user
      ? { to: "/perfil", label: "Mi Perfil", icon: FaUserCircle }
      : { to: "/login", label: "Login", icon: FaSignInAlt },
  ]

  return (
    <Navbar as="header" expand="lg" collapseOnSelect className={styles.header}>
      <Container fluid className={styles.inner}>
        <Navbar.Brand
          as={Link}
          to="/"
          className={styles.brand}
          aria-label="Volver al inicio"
        >
          <img
            className={styles.brandLogo}
            src="/images/LogoReact.jpg"
            alt="React to Music"
          />
          <span className={styles.brandName}>React&Music</span>
        </Navbar.Brand>

        <div className={`${styles.actions} order-lg-last`}>
          <Link
            className={styles.cartLink}
            to="/cart"
            aria-label={`Carrito, ${totalItems} productos`}
          >
            <FaShoppingCart className={styles.cartIcon} aria-hidden="true" />
            {totalItems > 0 && (
              <span className={styles.cartCount}>{totalItems}</span>
            )}
          </Link>
          <Navbar.Toggle aria-controls="main-nav" className={styles.toggle}>
            <FaBars aria-hidden="true" />
          </Navbar.Toggle>
        </div>

        <Navbar.Collapse id="main-nav">
          <nav className={styles.navWrapper} aria-label="Navegación principal">
            <Nav as="ul" className={styles.nav}>
              {links.map(({ to, label, icon: Icon, end }) => (
                <Nav.Item as="li" key={to}>
                  <Nav.Link
                    as={NavLink}
                    to={to}
                    end={end}
                    eventKey={to}
                    className={styles.navLink}
                  >
                    <Icon aria-hidden="true" />
                    {label}
                  </Nav.Link>
                </Nav.Item>
              ))}
            </Nav>
          </nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}
