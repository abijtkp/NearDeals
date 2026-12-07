import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import './Wishlist.css';
import { useDispatch } from 'react-redux';
import { removeFromWishlist } from '../../features/wishlist/wishlistSlice';

function Wishlist() {
    const navigate = useNavigate();

    const [wishlistItems, setWishlistItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const dispatch = useDispatch();

    const handleRemoveFromWishlist = async (wishlistId) => {
        try {
            await api.delete(`wishlist/remove/${wishlistId}/`);

            dispatch(removeFromWishlist(wishlistId));

            setWishlistItems((previousItems) =>
                previousItems.filter((item) => item.id !== wishlistId)
            );
        } catch (error) {
            console.error('Error removing wishlist item:', error);
            alert('Unable to remove product from wishlist.');
        }
    };

    const handleMoveToCart = async (item) => {
        try {
            await api.post(`cart/add/${item.product.id}/`);

            const cartResponse = await api.get('cart/');

            dispatch(setCart(cartResponse.data));

            await api.delete(`wishlist/remove/${item.id}/`);

            dispatch(removeFromWishlist(item.id));

            setWishlistItems((previousItems) =>
                previousItems.filter(
                    (wishlistItem) => wishlistItem.id !== item.id
                )
            );

            alert('Product moved to cart successfully.');
        } catch (error) {
            console.error('Error moving product to cart:', error);
            alert(
                error.response?.data?.message ||
                'Unable to move product to cart.'
            );
        }
    };

    useEffect(() => {
        const fetchWishlist = async () => {
            try {
                const response = await api.get('wishlist/');
                setWishlistItems(response.data);
            } catch (error) {
                console.error('Error fetching wishlist:', error);
                setError('Unable to load your wishlist.');
            } finally {
                setLoading(false);
            }
        };

        fetchWishlist();
    }, []);

    return (
        <section className="wishlist-section">
            <div className="container">
                <h1>My Wishlist</h1>
                <p>Your saved products.</p>

                {loading && <p>Loading wishlist...</p>}

                {error && <p>{error}</p>}

                {!loading && !error && wishlistItems.length === 0 && (
                    <p>Your wishlist is empty.</p>
                )}

                {!loading && !error && wishlistItems.length > 0 && (
                    <div className="wishlist-grid">
                        {wishlistItems.map((item) => (
                            <div className="wishlist-card" key={item.id}>
                                <img
                                    src={`http://127.0.0.1:8000${item.product.image}`}
                                    alt={item.product.title}
                                />

                                <div className="wishlist-info">
                                    <h3>{item.product.title}</h3>

                                    <h2>
                                        ₹{Number(item.product.price).toLocaleString('en-IN')}
                                    </h2>

                                    <p>{item.product.location}</p>

                                    <button
                                        onClick={() => navigate(`/products/${item.product.id}`)}
                                    >
                                        View Details
                                    </button>

                                    <button
                                        onClick={() => handleRemoveFromWishlist(item.id)}
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}

export default Wishlist;