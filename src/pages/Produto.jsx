import { Link, useParams } from "react-router-dom"
import { UseFetch } from "../hooks/UseFetch"

const Produto = () => {
    // rota dinamica
    const {id} = useParams()

    // carregamento de dado individual
    const url = "http://localhost:3000/produtos/" + id

    const {data:produto,loading,erro}= UseFetch(url)

  return (
    <div>
        <p>ID do produto: {id}</p>
        {erro ? <p>Ocorreu um erro.</p>: loading ? <p>Carregando dados...</p>:produto && (
            <div>
                <h1>{produto.nome}</h1>
                <p>R${produto.valor}</p>
                {/* nested routes */}
                <Link to={`/produtos/${produto.id}/info`}>Mais informações</Link>
            </div>
        )}
    </div>
  )
}

export default Produto