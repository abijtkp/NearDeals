import { useEffect, useState } from 'react';
import { MapPin, ArrowRight, Heart } from 'lucide-react';
import api from '../../services/api';
import './FeatureProducts.css';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addToWishlist, removeFromWishlist } from '../../features/wishlist/wishlistSlice';
import { addToCart } from '../../features/cart/cartSlice';
import { ShoppingCart } from 'lucide-react';


function FeatureProducts({ searchTerm, location, minPrice, maxPrice, sortBy }) {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const isAuthenticated = useSelector(
        (state) => state.auth.isAuthenticated
    );

    const userId = useSelector(
        (state) => state.auth.userId
    );

    const wishlistItems = useSelector(
        (state) => state.wishlist.items
    );

    const cartItems = useSelector(
        (state) => state.cart.items
    );

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const handleToggleWishlist = async (productId) => {
        if (!isAuthenticated) {
            navigate('/login');
            return;
        }

        const wishlistItem = wishlistItems.find(
            (item) => item.product.id === productId
        );

        try {
            if (wishlistItem) {
                await api.delete(`wishlist/remove/${wishlistItem.id}/`);
                dispatch(removeFromWishlist(wishlistItem.id));
            } else {
                const response = await api.post(`wishlist/add/${productId}/`);
                dispatch(addToWishlist(response.data.wishlist));
            }
        } catch (error) {
            console.error('Error updating wishlist:', error);
            alert('Unable to update wishlist.');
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

    useEffect(() => {
        const fetchProducts = async () => {
        try {
            const response = await api.get('products/');
            setProducts(response.data);
        } catch (error) {
            console.error('Error fetching products:', error);
            setError('Unable to load products. Please try again later.');
        } finally {
            setLoading(false);
        }
        };

        fetchProducts();
    }, []);

    const filteredProducts = products
        .filter((product) => {
            const search = searchTerm.trim().toLowerCase();
            const selectedLocation = location.trim().toLowerCase();
            const price = Number(product.price);

            const matchesSearch =
                !search ||
                String(product.title || '').toLowerCase().includes(search) ||
                String(product.description || '').toLowerCase().includes(search);

            const matchesLocation =
                !selectedLocation ||
                String(product.location || '').toLowerCase().includes(selectedLocation);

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
    <section className="featured-section">
      <div className="container">

        <div className="featured-heading">
          <div>
            <span className="section-tag">Top Picks</span>
            <h2>Featured Products</h2>
            <p>Discover great deals from your local community.</p>
          </div>

          <button className="view-all-btn">
            View All <ArrowRight size={16} />
          </button>
        </div>


        {loading && <p>Loading products...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && products.length === 0 && (
          <p>No products available.</p>
        )}

        {!loading && !error && products.length > 0 && filteredProducts.length === 0 && (
        <p>No products found matching your search.</p>
        )}


        {!loading && !error && (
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
                        className={`wishlist-btn ${
                            wishlistItems.some(
                                (item) => item.product.id === product.id
                            ) ? 'wishlisted' : ''
                        }`}
                        onClick={() => handleToggleWishlist(product.id)}
                        aria-label="Toggle Wishlist"
                    >
                        <Heart
                            size={20}
                            fill={
                                wishlistItems.some(
                                    (item) => item.product.id === product.id
                                ) ? '#e53935' : 'none'
                            }
                            color={
                                wishlistItems.some(
                                    (item) => item.product.id === product.id
                                ) ? '#e53935' : 'currentColor'
                            }
                        />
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
                    className="product-view-btn"
                    onClick={() => navigate(`/products/${product.id}`)}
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
        )}

      </div>
    </section>
  );
}

export default FeatureProducts;
