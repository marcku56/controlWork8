import { NavLink } from 'react-router'

const Header = () => {
    return (
        <header className="header">
            <h1 className="logo">Global products</h1>

            <nav className="nav">
                <NavLink to="/">Products</NavLink>
                <NavLink to="/products/add">Add new product</NavLink>
            </nav>
        </header>
    )
}

export default Header