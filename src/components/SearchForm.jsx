import { useNavigate } from "react-router-dom"
import { useState } from "react"

const SearchForm = () => {
  const [query, setQuery] = useState("")
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!query) return

    navigate(`/search?q=${query}`)
    setQuery("")
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Buscar produto..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button>Buscar</button>
    </form>
  )
}

export default SearchForm
