import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar/Navbar.jsx';
import Home from './pages/Home/Home.jsx';
import Products from './pages/Products/Products.jsx';
import ProductDetails from './pages/ProductDetails/ProductDetails.jsx';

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
          <Route path="/login" element={<h1>Login Page</h1>} />
          <Route path="/register" element={<h1>Register Page</h1>} />
        </Routes>
      </main>
    </>
  );
}

export default App;
