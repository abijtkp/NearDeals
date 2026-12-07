import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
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


function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');
  const [showProductListing, setShowProductListing] = useState(false);
  const dispatch = useDispatch();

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
    setShowProductListing(true);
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
              />
            }
          />

          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<h1>Register Page</h1>} />
    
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

        </Routes>
      </main>
    </>
  );
}

export default App;
