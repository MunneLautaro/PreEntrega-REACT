import styled, { css } from "styled-components"

export const BotonAccion = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 14px;
  border: 1px solid var(--border);
  border-radius: 4px;
  background: transparent;
  color: var(--texto);
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease,
    box-shadow 0.2s ease;

  &:hover:not(:disabled),
  &:focus-visible {
    transform: translateY(-2px);
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`

export const BotonEditar = styled(BotonAccion)`
  border-color: var(--fondo-oscuro);
  color: var(--fondo-oscuro);

  &:hover:not(:disabled),
  &:focus-visible {
    background-color: var(--fondo-oscuro);
    color: var(--texto-claro);
  }

  ${({ $activo }) =>
    $activo &&
    css`
      &:disabled {
        border-color: var(--acento-principal);
        background-color: var(--acento-principal);
        color: var(--fondo-oscuro);
        opacity: 1;
      }
    `}
`

export const BotonEliminar = styled(BotonAccion)`
  border-color: var(--color-secundario);
  color: var(--color-secundario);

  &:hover:not(:disabled),
  &:focus-visible {
    background-color: var(--color-secundario);
    color: var(--texto-claro);
  }
`
