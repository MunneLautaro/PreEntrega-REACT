import * as authService from "../services/auth.service.js"

export const register = async (req, res) => {
  const session = await authService.register(req.body)
  res.status(201).json({ ok: true, data: session })
}

export const login = async (req, res) => {
  const session = await authService.login(req.body)
  res.json({ ok: true, data: session })
}
