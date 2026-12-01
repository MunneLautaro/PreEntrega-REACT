import { Router } from "express"
import {
  createProduct,
  deleteProduct,
  getCategories,
  getProductById,
  getProducts,
  getProductsByCursor,
  updateProduct,
} from "../controllers/product.controller.js"
import { adminOnly } from "../middlewares/auth.js"
import { validate } from "../middlewares/validate.js"
import { parseCursor, parsePagination } from "../middlewares/parsePagination.js"
import { validateObjectId } from "../middlewares/validateObjectId.js"
import {
  createProductSchema,
  updateProductSchema,
} from "../validations/product.validation.js"

const router = Router()

router.get("/", parsePagination(), getProducts)
router.post("/", adminOnly, validate(createProductSchema), createProduct)

router.get("/categories", getCategories)
router.get("/cursor", parseCursor({ defaultLimit: 12 }), getProductsByCursor)

router.get("/:id", validateObjectId(), getProductById)
router.patch(
  "/:id",
  adminOnly,
  validateObjectId(),
  validate(updateProductSchema),
  updateProduct,
)
router.put(
  "/:id",
  adminOnly,
  validateObjectId(),
  validate(createProductSchema),
  updateProduct,
)
router.delete("/:id", adminOnly, validateObjectId(), deleteProduct)

export default router
