import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { env } from "../config/env.js"
import { User } from "../models/user.model.js"
import { HttpError } from "../utils/HttpError.js"

const SALT_ROUNDS = 10

const createSession = (user) => {
  const publicUser = { id: user.id, email: user.email, rol: user.rol }
  const token = jwt.sign(publicUser, env.jwtSecret, { expiresIn: env.jwtExpiresIn })
  return { user: publicUser, token }
}

export const register = async ({ email, password }) => {
  if (await User.exists({ email })) {
    throw new HttpError(409, "El email ya está registrado")
  }

  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS)
  const user = await User.create({ email, password: hashedPassword })
  return createSession(user)
}

export const login = async ({ email, password }) => {
  const user = await User.findOne({ email }).select("+password")
  const isValid = user && (await bcrypt.compare(password, user.password))

  if (!isValid) {
    throw new HttpError(401, "Email o contraseña incorrectos")
  }

  return createSession(user)
}
