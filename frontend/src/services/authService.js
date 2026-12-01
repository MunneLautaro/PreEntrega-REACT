import { request } from "./api"

export const registerUser = (email, password) =>
  request("/auth/register", { method: "POST", body: { email, password } })

export const loginUser = (email, password) =>
  request("/auth/login", { method: "POST", body: { email, password } })
