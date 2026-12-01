import { useParams } from "react-router-dom"
import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { Helmet } from "react-helmet"
import { toast } from "react-toastify"
import { FaArrowLeft, FaCartPlus, FaMinus, FaPlus } from "react-icons/fa"
import { useCart } from "../../../hooks/useCart"
import { getProductById } from "../../../services/productService"
import Loader from "../../ui/Loader"
import styles from "./ProductDetail.module.css"

function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [isLoading, setIsLoading] = useState(true)
  const { addToCart } = useCart()

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setIsLoading(true)
        setProduct(await getProductById(id))
      } catch (error) {
        // 400 (id inválido) y 404 (no existe) se muestran como "no encontrado"
        if (error.status !== 400 && error.status !== 404) {
          console.error("Error fetching product:", error)
        }
        setProduct(null)
      } finally {
        setIsLoading(false)
      }
    }

    fetchProduct()
  }, [id])
  const incrementQuantity = () => {
    if (product && quantity < product.stock) {
      setQuantity((currentQuantity) => currentQuantity + 1)
    }
  }

  const decrementQuantity = () => {
    setQuantity((currentQuantity) => Math.max(1, currentQuantity - 1))
  }

  const handleAddToCart = () => {
    if (product && product.stock > 0) {
      addToCart(product, quantity)
      toast.success(`Agregaste ${quantity} ${product.name} a tu carrito.`)
    }
  }

  if (isLoading) {
    return <Loader label="Cargando producto..." />
  }

  if (!product) {
    return (
      <section className={styles.statusMessage}>
        <Helmet>
          <title>Producto no encontrado</title>
          <meta name="robots" content="noindex" />
        </Helmet>
        <h1>Producto no encontrado</h1>
        <Link className={styles.backLink} to="/">
          <FaArrowLeft aria-hidden="true" /> Volver al catálogo
        </Link>
      </section>
    )
  }

  const isOutOfStock = product.stock === 0
  const metaDescription = `${product.name} a $${product.price.toFixed(2)} en React&Music. ${
    product.description || `Detalles y precio del producto ${product.name}.`
  }`.slice(0, 160)

  return (
    <section className={styles.detailSection}>
      <Helmet>
        <title>{product.name}</title>
        <meta name="description" content={metaDescription} />
        <meta property="og:title" content={`${product.name} | React&Music`} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:image" content={product.image} />
        <meta property="og:type" content="product" />
      </Helmet>
      <Link className={styles.backLink} to="/">
        <FaArrowLeft aria-hidden="true" /> Volver al catálogo
      </Link>

      <article className={styles.detailCard}>
        <div className={styles.imagePanel}>
          <span className={styles.productTag}>
            {product.category ?? "Producto destacado"}
          </span>
          <img
            src={product.image}
            alt={product.name}
            className={styles.productImage}
          />
        </div>

        <div className={styles.productInfo}>
          <p className={styles.eyebrow}>Detalle del producto</p>
          <h1 className={styles.productName}>{product.name}</h1>
          <p className={styles.productDescription}>
            {product.description ||
              "Una elección especial para disfrutar todos los días."}
          </p>

          <div className={styles.divider} />

          <div className={styles.priceRow}>
            <span className={styles.price}>${product.price.toFixed(2)}</span>
            <span
              className={`${styles.stock} ${isOutOfStock ? styles.stockEmpty : ""}`}
            >
              {isOutOfStock ? "Sin stock" : `${product.stock} disponibles`}
            </span>
          </div>

          <div className={styles.purchaseArea}>
            <div className={styles.quantityControl}>
              <button
                type="button"
                onClick={decrementQuantity}
                disabled={isOutOfStock || quantity === 1}
                aria-label="Disminuir cantidad"
              >
                <FaMinus aria-hidden="true" />
              </button>
              <span aria-live="polite">{quantity}</span>
              <button
                type="button"
                onClick={incrementQuantity}
                disabled={isOutOfStock || quantity === product.stock}
                aria-label="Aumentar cantidad"
              >
                <FaPlus aria-hidden="true" />
              </button>
            </div>
            <button
              type="button"
              className={styles.addButton}
              onClick={handleAddToCart}
              disabled={isOutOfStock}
            >
              {!isOutOfStock && <FaCartPlus aria-hidden="true" />}
              {isOutOfStock ? "Producto agotado" : "Agregar al carrito"}
            </button>
          </div>
        </div>
      </article>
    </section>
  )
}

export default ProductDetail
