import { getSession } from "./session"

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000/api"

const send = async (path, { method = "GET", body } = {}) => {
  const token = getSession()?.token
  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      ...(body !== undefined && { "Content-Type": "application/json" }),
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    ...(body !== undefined && { body: JSON.stringify(body) }),
  })
  const data = await response.json().catch(() => null)

  if (!response.ok) {
    const error = new Error(
      data?.message ?? "Error al comunicarse con el servidor",
    )
    error.status = response.status
    error.details = data?.details
    throw error
  }

  return data
}

export const request = async (path, options) =>
  (await send(path, options))?.data

const toQuery = (params) =>
  new URLSearchParams(
    Object.entries(params).filter(([, value]) => value !== undefined),
  )

export const requestPage = async (path, params) => {
  const body = await send(`${path}?${toQuery(params)}`)
  return { items: body.data, pagination: body.pagination }
}

export const requestCursor = async (path, params) => {
  const body = await send(`${path}?${toQuery(params)}`)
  return { items: body.data, cursor: body.cursor }
}

export const getErrorMessage = (error) =>
  error.details?.[0]?.message ?? error.message
