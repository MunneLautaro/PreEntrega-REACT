import { useCallback, useEffect, useRef, useState } from "react"
import { useSearchParams } from "react-router-dom"
import { Helmet } from "react-helmet"
import { Alert, Button, Col, Container, Row, Spinner } from "react-bootstrap"
import { FaChevronDown, FaChevronUp } from "react-icons/fa"
import { useCursorList } from "../../../hooks/useCursorList"
import { useSearch } from "../../../hooks/useSearch"
import { useDebounce } from "../../../hooks/useDebounce"
import {
  getCategoryCounts,
  getProductsByCursor,
} from "../../../services/productService"
import SearchBar from "../../SearchBar/SearchBar"
import Loader from "../../ui/Loader"
import CategoryFilter from "../CategoryFilter/CategoryFilter"
import ProductCardList from "../ProductCardList/ProductCardList"
import styles from "./ProductListContainer.module.css"

const ALL = "Todas"
const PRODUCTS_PER_PAGE = 12

function ProductListContainer() {
  const sectionRef = useRef(null)
  const [searchParams, setSearchParams] = useSearchParams()
  const [categoryCounts, setCategoryCounts] = useState([])
  const { busqueda, setBusqueda } = useSearch()
  const search = useDebounce(busqueda.trim(), 350) || undefined

  const selectedCategory = searchParams.get("categoria") ?? ALL
  const category = selectedCategory === ALL ? undefined : selectedCategory

  const fetchPage = useCallback(
    (after, limit) => getProductsByCursor(after, limit, { category, search }),
    [category, search],
  )

  const {
    items: products,
    total,
    isLoading,
    isLoadingMore,
    hasMore,
    error,
    loadMore,
    showLess,
  } = useCursorList(fetchPage, PRODUCTS_PER_PAGE)

  useEffect(() => {
    getCategoryCounts()
      .then(setCategoryCounts)
      .catch((error) => console.error("Error al cargar las categorías:", error))
  }, [])

  const handleCategoryChange = (name) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      if (name === ALL) next.delete("categoria")
      else next.set("categoria", name)
      return next
    })
  }

  const handleShowLess = () => {
    showLess()
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  const categories = [
    {
      name: ALL,
      count: categoryCounts.reduce((sum, { count }) => sum + count, 0),
    },
    ...categoryCounts,
  ]

  const hasSeveralPages = products.length > PRODUCTS_PER_PAGE
  const pageTitle = category ? `${category} | Catálogo` : "Catálogo"
  const pageDescription = category
    ? `Comprá instrumentos de ${category.toLowerCase()} en React&Music: precios, stock y envío.`
    : "Catálogo de instrumentos musicales de React&Music: guitarras, teclados, percusión, vientos y más."

  const renderResults = () => {
    if (error && products.length === 0) {
      return (
        <p className={`${styles.statusMessage} ${styles.error}`}>
          No pudimos cargar los productos. Probá de nuevo en un rato.
        </p>
      )
    }

    if (products.length === 0) {
      if (isLoading) {
        return <Loader label="Cargando productos..." minHeight="40vh" />
      }
      return (
        <p className={styles.statusMessage}>
          {search
            ? `No encontramos productos que coincidan con "${search}".`
            : "No hay productos para mostrar."}
        </p>
      )
    }

    return (
      <div
        className={`${styles.results} ${isLoading ? styles.loading : ""}`}
        aria-busy={isLoading || isLoadingMore}
      >
        <ProductCardList products={products} />
      </div>
    )
  }

  const renderMoreControls = () => {
    if (products.length === 0 || isLoading) return null

    return (
      <div className={styles.moreControls}>
        <p className={styles.summary} aria-live="polite">
          Mostrando {products.length} de {total} productos
        </p>

        {error && (
          <p className={`${styles.summary} ${styles.error}`} role="alert">
            No pudimos cargar más productos. Probá de nuevo.
          </p>
        )}

        <Row className="w-100 justify-content-center g-2">
          {hasSeveralPages && (
            <Col xs={12} sm="auto">
              <Button
                className={styles.lessButton}
                onClick={handleShowLess}
                aria-label="Ver menos productos y volver al inicio del catálogo"
              >
                <FaChevronUp aria-hidden="true" /> Ver menos
              </Button>
            </Col>
          )}

          {hasMore ? (
            <Col xs={12} sm="auto">
              <Button
                className={styles.moreButton}
                onClick={loadMore}
                disabled={isLoadingMore}
                aria-label="Cargar más productos"
              >
                {isLoadingMore ? (
                  <Spinner as="span" animation="border" size="sm" aria-hidden="true" />
                ) : (
                  <FaChevronDown aria-hidden="true" />
                )}
                {isLoadingMore ? "Cargando..." : "Cargar más"}
              </Button>
            </Col>
          ) : (
            hasSeveralPages && (
              <Col xs={12} sm="auto">
                <Alert variant="light" className={`m-0 ${styles.endMessage}`}>
                  No hay más productos para mostrar.
                </Alert>
              </Col>
            )
          )}
        </Row>
      </div>
    )
  }

  return (
    <Container as="section" ref={sectionRef} className={styles.section}>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
      </Helmet>

      <header className={styles.header}>
        <p className={styles.eyebrow}>Catálogo</p>
        <h1 className={styles.title}>Nuestros instrumentos</h1>
        <p className={styles.subtitle} aria-live="polite">
          {total} {total === 1 ? "producto" : "productos"}
          {category && ` en ${category}`}
          {search && ` para "${search}"`}
        </p>
      </header>

      <Row className="justify-content-center mt-4">
        <Col xs={12} md={9} lg={7} xl={6}>
          <SearchBar
            id="product-search"
            value={busqueda}
            onChange={setBusqueda}
            placeholder="Buscar productos por nombre..."
          />
        </Col>
      </Row>

      {categoryCounts.length > 0 && (
        <CategoryFilter
          categories={categories}
          selected={selectedCategory}
          onSelect={handleCategoryChange}
        />
      )}

      {renderResults()}
      {renderMoreControls()}
    </Container>
  )
}

export default ProductListContainer
