import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import SearchBar from '../SearchBar/SearchBar';
import './Navbar.css';

function Navbar({
      searchTerm,
      setSearchTerm,
      location,
      setLocation,
      onSearch,
      onLogoClick
    }) {
      return (
        <header className="navbar">
          <div className="container navbar-container">

            <Link
              to="/"
              className="navbar-logo"
              onClick={onLogoClick}
            >

              <span className="logo-icon">
                <ShoppingBag size={22} />
              </span>
              <span>NearDeals</span>
            </Link>

            <SearchBar
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              location={location}
              setLocation={setLocation}
              onSearch={onSearch}
            />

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
