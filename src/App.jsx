import "./App.css"

// 1 - config react router
import {BrowserRouter,Routes,Route, Navigate} from "react-router-dom" 

// pages
import Home from "./pages/Home"
import About from "./pages/About"
import Produto from "./pages/Produto"
import Info from "./pages/Info"
import NotFound from "./pages/NotFound"

//components
import NavBar from "./components/NavBar"
import SearchForm from "./components/SearchForm"
import Search from "./pages/Search"

const App = () => {
  return (
    <div>
      <h1>React Router</h1>
      <BrowserRouter>
      <NavBar/> 
      {/* search */}
      <SearchForm/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          {/* rota dinamica */}
          <Route path="/produtos/:id" element={<Produto/>}/>
          {/* nested route */}
          <Route path="/produtos/:id/info" element={<Info/>}/>
          {/* search */}
          <Route path="/search" element={<Search/>}/>
          {/* redirect */}
          <Route path="/company" element={<Navigate to="/about"/>}/>
          {/* no match route */}
          <Route path="*" element={<NotFound/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App