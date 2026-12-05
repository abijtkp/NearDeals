
import { Link, NavLink } from 'react-router-dom';
import { Search, ShoppingBag } from 'lucide-react';
import './Navbar.css';

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-container">

        <Link to="/" className="navbar-logo">
          <span className="logo-icon">
            <ShoppingBag size={22} />
          </span>
          <span>NearDeals</span>
        </Link>

        <nav className="navbar-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/products">Browse Products</NavLink>
        </nav>

        <div className="navbar-actions">
          <Link to="/login" className="login-link">
            Login
          </Link>

          <Link to="/register" className="register-button">
            Get Started
          </Link>
        </div>

      </div>
    </header>
  );
}

export default Navbar;
