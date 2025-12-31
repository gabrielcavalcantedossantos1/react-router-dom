// style
import "./NavBar.css"

// importando o link do react router
import { Link,NavLink } from "react-router-dom"

const NavBar = () => {
  return (
    <nav>
        {/* <Link to="/">Home</Link>
        <Link to="/about">about</Link> */}
        <NavLink to="/">Home</NavLink>
        <NavLink to='/about'>sobre</NavLink>
    </nav>
  )
}

export default NavBar