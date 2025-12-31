import { useSearchParams, Link } from "react-router-dom"
import { UseFetch } from "../hooks/UseFetch"

const Search = () => {
  const [searchParams] = useSearchParams()
  const query = searchParams.get("q")

  const url = query
    ? `http://localhost:3000/produtos?nome_like=${query}`
    : null

  const { data: itens, loading, error } = UseFetch(url)

  return (
    <div>
      <h1>Resultados disponíveis</h1>

      {loading && <p>Carregando...</p>}
      {error && <p>Ocorreu um erro 😢</p>}

      {!loading && itens && itens.length === 0 && (
        <p>Nenhum produto encontrado</p>
      )}

      <ul className="products">
        {itens && itens.map(item => (
          <li key={item.id}>
            <h2>{item.nome}</h2>
            <p>R$: {item.valor}</p>
            <Link to={`/produtos/${item.id}`}>Detalhes</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Search
