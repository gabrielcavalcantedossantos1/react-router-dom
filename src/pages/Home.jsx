// style
import "./Home.css"

// react router dom
import { Link } from "react-router-dom"

// data
import { UseFetch } from "../hooks/UseFetch"

const Home = () => {
  // url dos arquivos
  const url = 'http://localhost:3000/produtos'

  const {data: itens,loading,error} = UseFetch(url)
  
  return (
    <div>
      <h1>Produtos</h1>
      {error ? <p className="erroOuDados">Erro ao carregar dados...</p>: loading ? <p className="erroOuDados">Carregando dados...</p>: itens && (<ul className="products">
        {itens.map(item => (
          <li key={item.id}>
            <h2>{item.nome}</h2> 
            <p>R$: {item.valor}</p>
            {/* rota dinamica */}
            <Link to={`/produtos/${item.id}`}>Detalhes</Link>
          </li>
        ))}
      </ul>)}
    </div>
  )
}

export default Home