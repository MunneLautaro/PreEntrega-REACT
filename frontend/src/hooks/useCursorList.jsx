import { useCallback, useEffect, useRef, useState } from "react"

export const useCursorList = (fetchPage, limit) => {
  const [items, setItems] = useState([])
  const [total, setTotal] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [lastVisible, setLastVisible] = useState(null)
  const [hasMore, setHasMore] = useState(false)
  const [error, setError] = useState(null)
  const requestId = useRef(0)

  const applyCursor = (cursor) => {
    setTotal(cursor.total)
    setLastVisible(cursor.next)
    setHasMore(cursor.hasMore)
  }

  useEffect(() => {
    const id = ++requestId.current

    const loadFirstPage = async () => {
      try {
        setIsLoading(true)
        setError(null)
        const { items: firstPage, cursor } = await fetchPage(undefined, limit)
        if (id !== requestId.current) return
        setItems(firstPage)
        applyCursor(cursor)
      } catch (error) {
        if (id === requestId.current) setError(error)
      } finally {
        if (id === requestId.current) setIsLoading(false)
      }
    }

    loadFirstPage()
  }, [fetchPage, limit])

  const loadMore = useCallback(async () => {
    if (!hasMore || isLoadingMore) return
    const id = requestId.current

    try {
      setIsLoadingMore(true)
      const { items: nextPage, cursor } = await fetchPage(lastVisible, limit)
      if (id !== requestId.current) return
      setItems((previous) => [...previous, ...nextPage])
      applyCursor(cursor)
    } catch (error) {
      if (id === requestId.current) setError(error)
    } finally {
      setIsLoadingMore(false)
    }
  }, [fetchPage, limit, hasMore, isLoadingMore, lastVisible])

  const showLess = useCallback(() => {
    if (items.length <= limit) return
    requestId.current++
    setIsLoadingMore(false)
    setItems(items.slice(0, limit))
    setLastVisible(items[limit - 1].id)
    setHasMore(true)
  }, [items, limit])

  return { items, total, isLoading, isLoadingMore, hasMore, error, loadMore, showLess }
}
