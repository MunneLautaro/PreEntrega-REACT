import * as productService from "../services/product.service.js"

const getFilters = (query) => ({
  category: typeof query.category === "string" ? query.category : undefined,
  search:
    typeof query.search === "string" ? query.search.trim() || undefined : undefined,
})

export const getProductsByCursor = async (req, res) => {
  const { items, cursor } = await productService.getCursorPage({
    ...getFilters(req.query),
    ...req.cursor,
  })
  res.json({ ok: true, data: items, cursor })
}

export const getProducts = async (req, res) => {
  const { category, search } = getFilters(req.query)

  if (req.pagination) {
    const { items, pagination } = await productService.getPage({
      category,
      search,
      ...req.pagination,
    })
    return res.json({ ok: true, data: items, pagination })
  }

  const products = await productService.getAll({ category, search })
  res.json({ ok: true, data: products })
}

export const getCategories = async (req, res) => {
  if (req.query.withCount === "true") {
    const categories = await productService.getCategoryCounts()
    categories.sort((a, b) => a.name.localeCompare(b.name))
    return res.json({ ok: true, data: categories })
  }

  const categories = await productService.getCategories()
  res.json({ ok: true, data: categories.sort() })
}

export const getProductById = async (req, res) => {
  const product = await productService.getById(req.params.id)
  res.json({ ok: true, data: product })
}

export const createProduct = async (req, res) => {
  const product = await productService.create(req.body)
  res.status(201).json({ ok: true, data: product })
}

export const updateProduct = async (req, res) => {
  const product = await productService.update(req.params.id, req.body)
  res.json({ ok: true, data: product })
}

export const deleteProduct = async (req, res) => {
  await productService.remove(req.params.id)
  res.status(204).end()
}
