import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Heart} from 'lucide-react';
import api from '../../services/api';
import './Products.css';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../../features/cart/cartSlice';
import { ShoppingCart } from 'lucide-react';


function Products({ searchTerm, location, minPrice, maxPrice, sortBy }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const userId = useSelector((state) => state.auth.userId);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get('products/');
        setProducts(response.data);
      } catch (error) {
        console.error('Error fetching products:', error);
        setError('Unable to load products.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToWishlist = async (productId) => {
    if (!isAuthenticated) {
        navigate('/login');
        return;
    }

    try {
        const response = await api.post(
        `wishlist/add/${productId}/`
        );

        alert(response.data.message);
    } catch (error) {
        console.error('Error adding to wishlist:', error);
        alert('Unable to add product to wishlist.');
    }
    };

    const handleAddToCart = async (productId) => {
        if (!isAuthenticated) {
            navigate('/login');
            return;
        }

        try {
            const response = await api.post(`cart/add/${productId}/`);

            if (response.status === 201) {
                dispatch(addToCart(response.data.cart_item));
            }

            alert(response.data.message);
        } catch (error) {
            console.error('Error adding to cart:', error);
            alert('Unable to add product to cart.');
        }
    };

    const filteredProducts = products
        .filter((product) => {
            const search = searchTerm.trim().toLowerCase();
            const selectedLocation = location.trim().toLowerCase();
            const price = Number(product.price);

            // Search filter: title or description
            const matchesSearch =
            !search ||
            String(product.title || '').toLowerCase().includes(search) ||
            String(product.description || '').toLowerCase().includes(search);

            // Location filter
            const matchesLocation =
            !selectedLocation ||
            String(product.location || '').toLowerCase().includes(selectedLocation);

            // Price filters
            const matchesMinPrice =
            minPrice === '' || price >= Number(minPrice);

            const matchesMaxPrice =
            maxPrice === '' || price <= Number(maxPrice);

            return (
            matchesSearch &&
            matchesLocation &&
            matchesMinPrice &&
            matchesMaxPrice
            );
        })
        .sort((a, b) => {
            if (sortBy === 'low-to-high') {
            return Number(a.price) - Number(b.price);
            }

            if (sortBy === 'high-to-low') {
            return Number(b.price) - Number(a.price);
            }

            return new Date(b.created_at) - new Date(a.created_at);
        });


  return (
    <section className="products-page">
      <div className="container">

        {/* Page Header */}
        <div className="products-page-header">
          <h1>Explore Products</h1>
          <p>Find great deals from people in your local community.</p>

          <div className="products-count">
            {filteredProducts.length} products found
          </div>
        </div>


        {/* Loading */}
        {loading && <p>Loading products...</p>}

        {/* Error */}
        {error && <p>{error}</p>}

        {/* Empty Database */}
        {!loading && !error && products.length === 0 && (
          <p>No products available.</p>
        )}

        {/* Search Results */}
        {!loading && !error && products.length > 0 && (
          <>
            {filteredProducts.length === 0 && (
              <p className="no-products">
                No products match your selected filters.
              </p>
            )}

            <div className="products-grid">
              {filteredProducts.map((product) => (
                <div className="product-card" key={product.id}>

                  <div className="product-image">
                        <img
                        src={`http://127.0.0.1:8000${product.image}`}
                        alt={product.title}
                        />

                        <button
                            type="button"
                            className="wishlist-btn"
                            onClick={() => handleAddToWishlist(product.id)}
                            aria-label="Add to Wishlist"
                            title="Add to Wishlist"
                        >
                            <Heart size={20} />
                        </button>
                    </div>

                  <div className="product-info">
                    <h3>{product.title}</h3>

                    <h2>
                      ₹{Number(product.price).toLocaleString('en-IN')}
                    </h2>

                    <div className="product-location">
                      <MapPin size={15} />
                      <span>{product.location}</span>
                    </div>

                    <button
                        type="button"
                        className="product-view-btn"
                        onClick={() => {
                            console.log('Clicked product ID:', product.id);
                            navigate(`/products/${product.id}`);
                        }}
                        >
                        View Details
                    </button>

                    {isAuthenticated && product.owner === userId ? (
                        <button
                            type="button"
                            className="add-to-cart-btn"
                            disabled
                        >
                            Your Product
                        </button>
                    ) : (
                        <button
                            type="button"
                            className="add-to-cart-btn"
                            onClick={() => handleAddToCart(product.id)}
                        >
                            <ShoppingCart size={18} />
                            Add to Cart
                        </button>
                    )}

                  </div>

                </div>
              ))}
            </div>
          </>
        )}

      </div>
    </section>
  );
}

export default Products;
