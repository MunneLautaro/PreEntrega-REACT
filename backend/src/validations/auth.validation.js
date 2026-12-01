import * as yup from "yup"

const email = yup
  .string()
  .trim()
  .lowercase()
  .email("El email no es válido")
  .required("El email es obligatorio")

export const registerSchema = yup.object({
  email,
  password: yup
    .string()
    .min(6, "La contraseña debe tener al menos 6 caracteres")
    .required("La contraseña es obligatoria"),
})

export const loginSchema = yup.object({
  email,
  password: yup.string().required("La contraseña es obligatoria"),
})
