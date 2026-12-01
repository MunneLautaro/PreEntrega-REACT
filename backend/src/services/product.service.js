import { Product } from "../models/product.model.js"
import { HttpError } from "../utils/HttpError.js"
import { paginate, paginateByCursor } from "../utils/paginate.js"

const SORT = { createdAt: -1, _id: -1 }
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

const buildFilter = ({ category, search } = {}) => ({
  ...(category && { category }),
  ...(search && { name: { $regex: escapeRegex(search), $options: "i" } }),
})

export const getAll = ({ category, search } = {}) =>
  Product.find(buildFilter({ category, search })).sort(SORT)

export const getPage = ({ category, search, page, limit }) =>
  paginate(Product, {
    filter: buildFilter({ category, search }),
    sort: SORT,
    page,
    limit,
  })

export const getCursorPage = ({ category, search, after, limit }) =>
  paginateByCursor(Product, {
    filter: buildFilter({ category, search }),
    after,
    limit,
  })

export const getCategories = () => Product.distinct("category")

export const getCategoryCounts = async () => {
  const groups = await Product.aggregate([
    { $group: { _id: "$category", count: { $sum: 1 } } },
  ])
  return groups.map(({ _id, count }) => ({ name: _id, count }))
}

export const getById = async (id) => {
  const product = await Product.findById(id)
  if (!product) throw new HttpError(404, "Producto no encontrado")
  return product
}

export const create = (data) => Product.create(data)

export const update = async (id, data) => {
  const product = await Product.findByIdAndUpdate(id, data, {
    returnDocument: "after",
    runValidators: true,
  })
  if (!product) throw new HttpError(404, "Producto no encontrado")
  return product
}

export const remove = async (id) => {
  const product = await Product.findByIdAndDelete(id)
  if (!product) throw new HttpError(404, "Producto no encontrado")
  return product
}
