import styled, { css } from "styled-components"
import { Spinner } from "react-bootstrap"
import { FaEdit, FaTrash } from "react-icons/fa"
import { BotonEditar, BotonEliminar } from "../../ui/BotonesAccion"
import Loader from "../../ui/Loader"
import styles from "./ProductAdminList.module.css"

const ProductoItem = styled.li`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
  padding: 12px 16px;
  border: 1px solid var(--border);
  border-left: 4px solid var(--border);
  border-radius: 6px;
  background-color: #fff;
  box-shadow: var(--shadow);
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease;

  &:hover {
    background-color: #f8f9fa;
  }

  ${({ $editando }) =>
    $editando &&
    css`
      &,
      &:hover {
        border-color: var(--acento-principal);
        background-color: rgba(217, 130, 43, 0.08);
      }
    `}

  @media (min-width: 576px) {
    flex-wrap: nowrap;
  }
`

const ProductoThumb = styled.img`
  flex-shrink: 0;
  width: 56px;
  height: 56px;
  border-radius: 4px;
  object-fit: cover;
  background: var(--detalle);
`

const ProductoInfo = styled.div`
  display: flex;
  flex: 1 1 calc(100% - 70px);
  flex-direction: column;
  min-width: 0;
  font-size: 16px;

  @media (min-width: 576px) {
    flex-basis: auto;
  }
`

const ProductoNombre = styled.span`
  overflow: hidden;
  font-weight: 700;
  text-overflow: ellipsis;
  white-space: nowrap;
`

const ProductoMeta = styled.span`
  color: rgba(26, 25, 24, 0.62);
  font-size: 0.85rem;
`

const Acciones = styled.div`
  display: flex;
  gap: 8px;
  width: 100%;

  & > * {
    flex: 1;
  }

  @media (min-width: 576px) {
    flex-shrink: 0;
    width: auto;

    & > * {
      flex: initial;
    }
  }
`

function ProductAdminList({
  products,
  isLoading,
  error,
  editingId,
  deletingId,
  onEdit,
  onDelete,
}) {
  if (error) {
    return <p className={`${styles.statusMessage} ${styles.error}`}>{error}</p>
  }

  if (products.length === 0) {
    return isLoading ? (
      <Loader label="Cargando productos..." minHeight="30vh" />
    ) : (
      <p className={styles.statusMessage}>Todavía no hay productos cargados.</p>
    )
  }

  return (
    <ul
      className={`${styles.list} ${isLoading ? styles.loading : ""}`}
      aria-busy={isLoading}
    >
      {products.map((product) => {
        const isEditing = editingId === product.id
        const isDeleting = deletingId === product.id

        return (
          <ProductoItem key={product.id} $editando={isEditing}>
            <ProductoThumb src={product.image} alt={product.name} loading="lazy" />
            <ProductoInfo>
              <ProductoNombre>{product.name}</ProductoNombre>
              <ProductoMeta>
                {product.category} · ${product.price.toFixed(2)} ·{" "}
                {product.stock} en stock
              </ProductoMeta>
            </ProductoInfo>
            <Acciones>
              <BotonEditar
                type="button"
                onClick={() => onEdit(product)}
                disabled={isEditing || isDeleting}
                $activo={isEditing}
                aria-label={`Editar ${product.name}`}
              >
                <FaEdit aria-hidden="true" />
                {isEditing ? "Editando" : "Editar"}
              </BotonEditar>
              <BotonEliminar
                type="button"
                onClick={() => onDelete(product)}
                disabled={isDeleting}
                aria-label={`Eliminar ${product.name}`}
              >
                {isDeleting ? (
                  <Spinner as="span" animation="border" size="sm" aria-hidden="true" />
                ) : (
                  <FaTrash aria-hidden="true" />
                )}
                {isDeleting ? "Eliminando..." : "Eliminar"}
              </BotonEliminar>
            </Acciones>
          </ProductoItem>
        )
      })}
    </ul>
  )
}

export default ProductAdminList
