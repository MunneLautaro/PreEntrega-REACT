import { useState } from "react"
import { SearchContext } from "../contexts/SearchContext"

export const SearchProvider = ({ children }) => {
  const [busqueda, setBusqueda] = useState("")

  return (
    <SearchContext.Provider value={{ busqueda, setBusqueda }}>
      {children}
    </SearchContext.Provider>
  )
}
