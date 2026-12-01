import app from "../src/app.js"
import { connectDB } from "../src/config/db.js"

let connection

export default async function handler(req, res) {
  connection ??= connectDB().catch((error) => {
    connection = undefined
    throw error
  })
  await connection
  return app(req, res)
}
