import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, ShoppingCart , Plus} from 'lucide-react';
import SearchBar from '../SearchBar/SearchBar';
import './Navbar.css';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../features/auth/authSlice';

function Navbar({
      searchTerm,
      setSearchTerm,
      location,
      setLocation,
      onSearch,
      onLogoClick
    }) {

      const {isAuthenticated, username } = useSelector(
        (state) => state.auth
      );

      const cartItems = useSelector(
          (state) => state.cart.items
      );

      const wishlistItems = useSelector(
          (state) => state.wishlist.items
      );

      const cartCount = cartItems.reduce(
          (total, item) => total + item.quantity,
          0
      );

      const wishlistCount = wishlistItems.length;

      const dispatch = useDispatch();
      const navigate = useNavigate();

      function handleLogout() {
        dispatch(logout());
        navigate('/login');
      }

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
              {isAuthenticated ? (
              <>

                <Link to="/add-product" className="add-product-link">
                  <Plus size={18} />
                  <span>Add Product</span>
                </Link>

    
                <Link to="/wishlist" className="wishlist-link" aria-label="Wishlist" title="Wishlist">
                  <Heart size={21} />

                  {wishlistCount > 0 && (
                      <span className="wishlist-count">
                          {wishlistCount}
                      </span>
                  )}
              </Link>

                <Link to="/cart" className="cart-link" aria-label="Cart" title="Cart">
                    <ShoppingCart size={21} />

                    {cartCount > 0 && (
                        <span className="cart-count">
                            {cartCount}
                        </span>
                    )}
                </Link>

                <Link to="/dashboard" className="profile-button">
                  {username}
                </Link>

                <button
                  type="button"
                  className="logout-button"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </>
            ) : (
                <>
                  <Link to="/login" className="login-link">
                    Login
                  </Link>

                  <Link to="/register" className="register-button">
                    Get Started
                  </Link>
                </>
              )}
            </div>

          </div>
        </header>
      );
    }

    export default Navbar;
