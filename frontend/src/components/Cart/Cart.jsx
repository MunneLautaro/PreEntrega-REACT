import { Helmet } from "react-helmet"
import { Link } from "react-router-dom"
import { Col, Row } from "react-bootstrap"
import {
  FaArrowLeft,
  FaMinus,
  FaPlus,
  FaShoppingCart,
  FaTrash,
} from "react-icons/fa"
import { useCart } from "../../hooks/useCart"
import { useConfirm } from "../../hooks/useConfirm"
import { BotonEliminar } from "../ui/BotonesAccion"
import styles from "./Cart.module.css"

const formatPrice = (value) => `$${value.toFixed(2)}`

const Cart = () => {
  const { cart, addToCart, removeOneFromCart, removeFromCart, clearCart, getCartTotal } =
    useCart()
  const { confirm } = useConfirm()

  const handleClearCart = async () => {
    const confirmacion = await confirm({
      title: "¿Vaciar el carrito?",
      message: "Se van a quitar todos los productos del carrito.",
      confirmText: "Vaciar carrito",
      variant: "danger",
    })
    if (confirmacion) clearCart()
  }

  const seo = (
    <Helmet>
      <title>Carrito de compras</title>
      <meta name="robots" content="noindex" />
    </Helmet>
  )

  if (cart.length === 0) {
    return (
      <div className={styles.empty}>
        {seo}
        <FaShoppingCart className={styles.emptyIcon} aria-hidden="true" />
        <h1 className={styles.emptyTitle}>El carrito está vacío</h1>
        <p className={styles.emptyText}>
          Agrega productos para continuar la compra.
        </p>
        <Link className={styles.emptyLink} to="/">
          <FaArrowLeft aria-hidden="true" /> Ir al catálogo
        </Link>
      </div>
    )
  }

  return (
    <section className={styles.cart} aria-labelledby="cart-title">
      {seo}
      <h1 id="cart-title" className={styles.heading}>
        Carrito de Compras
      </h1>
      <ul className={styles.items}>
        {cart.map((item) => (
          <li key={item.id} className={styles.cartItem}>
            <Row className="align-items-center g-3">
              <Col xs={12} md={5}>
                <h2 className={styles.productName}>{item.name}</h2>
                <p className={styles.detail}>
                  Precio unitario: {formatPrice(item.price)}
                </p>
              </Col>
              <Col xs={6} md={3}>
                <div
                  className={styles.quantityControl}
                  role="group"
                  aria-label={`Cantidad de ${item.name}`}
                >
                  <button
                    type="button"
                    onClick={() => removeOneFromCart(item.id)}
                    aria-label={`Quitar una unidad de ${item.name}`}
                  >
                    <FaMinus aria-hidden="true" />
                  </button>
                  <span aria-live="polite">{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => addToCart(item, 1)}
                    disabled={item.quantity >= item.stock}
                    aria-label={`Agregar una unidad de ${item.name}`}
                  >
                    <FaPlus aria-hidden="true" />
                  </button>
                </div>
              </Col>
              <Col
                xs={6}
                md={4}
                className="d-flex align-items-center justify-content-end gap-3"
              >
                <p className={styles.subtotal}>
                  {formatPrice(item.price * item.quantity)}
                </p>
                <BotonEliminar
                  type="button"
                  onClick={() => removeFromCart(item.id)}
                  aria-label={`Eliminar ${item.name} del carrito`}
                >
                  <FaTrash aria-hidden="true" />
                </BotonEliminar>
              </Col>
            </Row>
          </li>
        ))}
      </ul>
      <div className={styles.summary}>
        <h2 className={styles.totalLabel}>Total a pagar</h2>
        <p className={styles.total} aria-live="polite">
          {formatPrice(getCartTotal())}
        </p>
      </div>
      <button
        type="button"
        className={styles.clearButton}
        onClick={handleClearCart}
      >
        <FaTrash aria-hidden="true" />
        Vaciar Carrito
      </button>
    </section>
  )
}
export default Cart
