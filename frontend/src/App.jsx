import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Login from './pages/Login/Login.jsx';
import Navbar from './components/Navbar/Navbar.jsx';
import Home from './pages/Home/Home.jsx';
import Products from './pages/Products/Products.jsx';
import ProductDetails from './pages/ProductDetails/ProductDetails.jsx';
import DashBoard from './pages/DashBoard/Dashboard.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import AddProduct from './pages/AddProduct/AddProduct.jsx';
import EditProduct from './pages/EditProduct/EditProduct.jsx';
import Wishlist from './pages/Wishlist/Wishlist.jsx';
import Cart from './pages/Cart/Cart.jsx';
import { useDispatch, useSelector } from 'react-redux';
import api from './services/api';
import { setWishlist } from './features/wishlist/wishlistSlice';
import { setCart, setCartLoading, setCartError } from './features/cart/cartSlice';
import Checkout from './pages/Checkout/Checkout';
import OrderConfirmation from './pages/OrderConfirmation/OrderConfirmation';
import Register from './pages/Register/Register.jsx';

import NotFound from './pages/NotFound/NotFound.jsx';


function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');
  const [showProductListing, setShowProductListing] = useState(false);

  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const currentLocation = useLocation();

  const hideFilters = ['/login', '/register'].includes(
    currentLocation.pathname
  );

  const isAuthenticated = useSelector(
    (state) => state.auth.isAuthenticated
  );

  useEffect(() => {
    if (searchTerm.trim() !== '' || location.trim() !== '') {
      setShowProductListing(true);
    }
  }, [searchTerm, location]);

  function handleSearch() {
    setShowProductListing(true);
  }

  useEffect(() => {
      if (!isAuthenticated) {
        dispatch(setWishlist([]));
        return;
      }

      const fetchWishlist = async () => {
        try {
          const response = await api.get('wishlist/');
          dispatch(setWishlist(response.data));
        } catch (error) {
          console.error('Error fetching wishlist:', error);
        }
      };

      fetchWishlist();
    }, [isAuthenticated, dispatch]);

   useEffect(() => {
      if (!isAuthenticated) {
          dispatch(setCart([]));
          return;
      }

      const fetchCart = async () => {
          dispatch(setCartLoading(true));

          try {
              const response = await api.get('cart/');
              dispatch(setCart(response.data));
          } catch (error) {
              console.error('Error fetching cart:', error);

              dispatch(
                  setCartError(
                      error.response?.data?.message ||
                      'Unable to load your cart. Please try again.'
                  )
              );
          } finally {
              dispatch(setCartLoading(false));
          }
      };

      fetchCart();
  }, [isAuthenticated, dispatch]);

  function handleExploreProducts() {
      setSearchTerm('');
      setLocation('');
      setShowProductListing(false);
      navigate('/products');
  }

  function handleLogoClick() {
    setSearchTerm('');
    setLocation('');
    setShowProductListing(false);
  }

  
  return (
    <>
      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        location={location}
        setLocation={setLocation}
        onSearch={handleSearch}
        onLogoClick={handleLogoClick}
      />

      {/* Global Product Filters */}
      {!hideFilters && (
      <section className="global-filter-bar">
        
        <div className="container global-filter-container">
          <div className="global-price-filter">
            <input
              type="number"
              placeholder="Min Price"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              min="0"
            />

            <input
              type="number"
              placeholder="Max Price"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              min="0"
            />
          </div>

          <div className="global-sort-filter">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="newest">Newest First</option>
              <option value="low-to-high">Price: Low to High</option>
              <option value="high-to-low">Price: High to Low</option>
            </select>
          </div>
        </div>
      </section>
      )}

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <Home
                searchTerm={searchTerm}
                location={location}
                showProductListing={showProductListing}
                onExploreProducts={handleExploreProducts}
                minPrice={minPrice}
                maxPrice={maxPrice}
                sortBy={sortBy}
              />
            }
          />

          <Route
            path="/products"
            element={
              <Products
                searchTerm={searchTerm}
                location={location}
                minPrice={minPrice}
                maxPrice={maxPrice}
                sortBy={sortBy}
              />
            }
          />

          <Route
            path="/products/:id"
            element={<ProductDetails />}
          />

          <Route path="/login" element={<Login />} />

          <Route
            path="/register"
            element={<Register />}
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashBoard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/wishlist"
            element={
              <ProtectedRoute>
                <Wishlist />
              </ProtectedRoute>
            }
          />

          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <Cart />
              </ProtectedRoute>
            }
          />

          <Route
            path="/add-product"
            element={
              <ProtectedRoute>
                <AddProduct />
              </ProtectedRoute>
            }
          />

          <Route
            path="/edit-product/:id"
            element={
              <ProtectedRoute>
                <EditProduct />
              </ProtectedRoute>
            }
          />

          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />

          <Route
            path="/order-confirmation"
            element={
              <ProtectedRoute>
                <OrderConfirmation />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFound />} />
          
        </Routes>

      </main>
    </>
  );

}

export default App;
