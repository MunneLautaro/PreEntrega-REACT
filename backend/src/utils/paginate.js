export const paginate = async (Model, { filter = {}, sort, page, limit }) => {
  const [items, total] = await Promise.all([
    Model.find(filter)
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(limit),
    Model.countDocuments(filter),
  ])

  return {
    items,
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
  }
}

export const paginateByCursor = async (Model, { filter = {}, after, limit }) => {
  const [docs, total] = await Promise.all([
    Model.find(after ? { ...filter, _id: { $lt: after } } : filter)
      .sort({ _id: -1 })
      .limit(limit + 1),
    Model.countDocuments(filter),
  ])

  const hasMore = docs.length > limit
  const items = hasMore ? docs.slice(0, limit) : docs

  return {
    items,
    cursor: {
      limit,
      total,
      hasMore,
      next: hasMore ? items.at(-1).id : null,
    },
  }
}
