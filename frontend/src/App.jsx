import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login/Login.jsx';
import Navbar from './components/Navbar/Navbar.jsx';
import Home from './pages/Home/Home.jsx';
import Products from './pages/Products/Products.jsx';
import ProductDetails from './pages/ProductDetails/ProductDetails.jsx';
import DashBoard from './pages/DashBoard/Dashboard.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import EditProduct from './pages/EditProduct/EditProduct.jsx';


function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');
  const [showProductListing, setShowProductListing] = useState(false);

  useEffect(() => {
    if (searchTerm.trim() !== '' || location.trim() !== '') {
      setShowProductListing(true);
    }
  }, [searchTerm, location]);

  function handleSearch() {
    setShowProductListing(true);
  }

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
            path="/edit-product/:id"
            element={
              <ProtectedRoute>
                <EditProduct />
              </ProtectedRoute>
            }
          />

        </Routes>
      </main>
    </>
  );
}

export default App;
