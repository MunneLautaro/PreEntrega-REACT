import { Schema, model } from "mongoose"
import { toJSONPlugin } from "./plugins/toJSON.js"

export const ROLES = ["admin", "user"]

const userSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
    },
    password: { type: String, required: true, select: false },
    rol: { type: String, enum: ROLES, default: "user" },
  },
  { timestamps: true },
)

userSchema.plugin(toJSONPlugin)

export const User = model("User", userSchema, "usuarios")
