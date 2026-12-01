import jwt from "jsonwebtoken"
import { env } from "../config/env.js"
import { HttpError } from "../utils/HttpError.js"

export const authenticate = (req, _res, next) => {
  const [scheme, token] = req.headers.authorization?.split(" ") ?? []

  if (scheme !== "Bearer" || !token) {
    throw new HttpError(401, "Tenés que iniciar sesión")
  }

  try {
    req.user = jwt.verify(token, env.jwtSecret)
  } catch {
    throw new HttpError(401, "La sesión expiró o no es válida, volvé a iniciar sesión")
  }

  next()
}

export const authorize = (...roles) => (req, _res, next) => {
  if (!roles.includes(req.user.rol)) {
    throw new HttpError(403, "No tenés permisos para realizar esta acción")
  }
  next()
}

export const adminOnly = [authenticate, authorize("admin")]
