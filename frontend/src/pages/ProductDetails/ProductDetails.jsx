import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ShoppingCart } from 'lucide-react';
import api from '../../services/api';
import { setCart } from '../../features/cart/cartSlice';
import { removeFromWishlist } from '../../features/wishlist/wishlistSlice';
import './ProductDetails.css';

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const isAuthenticated = useSelector(
    (state) => state.auth.isAuthenticated
  );

  const wishlistItems = useSelector(
    (state) => state.wishlist.items
  );

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await api.get(`products/${id}/`);
        setProduct(response.data);
      } catch (error) {
        console.error('Error fetching product:', error);
        setError('Unable to load product details.');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
        if (!isAuthenticated) {
            navigate('/login');
            return;
        }

        try {
            const response = await api.post(`cart/add/${product.id}/`);

            const cartResponse = await api.get('cart/');

            dispatch(setCart(cartResponse.data));

            const wishlistItem = wishlistItems.find(
                (item) => item.product.id === product.id
            );

            if (wishlistItem) {
                await api.delete(`wishlist/remove/${wishlistItem.id}/`);

                dispatch(removeFromWishlist(wishlistItem.id));
            }

            alert(response.data.message);
        } catch (error) {
            console.error('Error adding to cart:', error);
            alert(
                error.response?.data?.message ||
                'Unable to add product to cart.'
            );
        }
    };

  if (loading) {
    return <p>Loading product details...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
  <section className="product-details">
    <div className="product-details-image">
      <img
        src={`http://127.0.0.1:8000${product.image}`}
        alt={product.title}
      />
    </div>

    <div className="product-details-info">
      <h1>{product.title}</h1>
      <h2>₹{Number(product.price).toLocaleString('en-IN')}</h2>
      <p>{product.description}</p>
      <p>Location: {product.location}</p>

      <button
            type="button"
            className="add-to-cart-btn"
            onClick={handleAddToCart}
        >
            <ShoppingCart size={18} />
            Add to Cart
      </button>
    </div>
  </section>
);
}

export default ProductDetails;