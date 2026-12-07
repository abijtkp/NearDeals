import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import './Checkout.css';
import { useDispatch } from 'react-redux';
import { setCart } from '../../features/cart/cartSlice';
function Checkout() {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [placingOrder, setPlacingOrder] = useState(false);
    const [orderError, setOrderError] = useState('');

    useEffect(() => {
        const fetchCheckoutCart = async () => {
            try {
                setLoading(true);
                setError('');

                const response = await api.get('cart/');

                setCartItems(response.data);
            } catch (error) {
                console.error('Checkout cart error:', error);

                setError(
                    error.response?.data?.message ||
                    'Unable to load checkout details.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchCheckoutCart();
    }, []);

    const handlePlaceOrder = async () => {
        try {
            setPlacingOrder(true);
            setOrderError('');

            const response = await api.post('orders/create/');

            dispatch(setCart([]))
            
            navigate('/order-confirmation', {
                state: {
                    order: response.data.order
                }
            });

        } catch (error) {
            console.error('Place order error:', error);

            const errors = error.response?.data?.errors;

            setOrderError(
                errors?.length
                    ? errors.join(' ')
                    : error.response?.data?.message ||
                    'Unable to place your order. Please try again.'
            );
        } finally {
            setPlacingOrder(false);
        }
    };

    const cartTotal = cartItems.reduce(
        (total, item) =>
            total + Number(item.product.price) * item.quantity,
        0
    );

    const totalItems = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const unavailableItems = cartItems.filter(
        (item) =>
            item.product.status !== 'available' ||
            item.product.stock < item.quantity
    );

    if (loading) {
        return (
            <section className="checkout-page">
                <div className="container">
                    <p>Loading checkout details...</p>
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section className="checkout-page">
                <div className="container">
                    <p className="cart-error">{error}</p>

                    <button onClick={() => navigate('/cart')}>
                        Back to Cart
                    </button>
                </div>
            </section>
        );
    }

    if (cartItems.length === 0) {
        return (
            <section className="checkout-page">
                <div className="container">
                    <h2>Your cart is empty.</h2>

                    <button onClick={() => navigate('/')}>
                        Continue Shopping
                    </button>
                </div>
            </section>
        );
    }

    return (
        <section className="checkout-page">
            <div className="container">
                <h1>Checkout</h1>

                <div className="checkout-content">
                    <div className="checkout-products">
                        <h2>Order Summary</h2>

                        {unavailableItems.length > 0 && (
                            <div className="checkout-stock-error">
                                <h3>Stock Availability Warning</h3>

                                {unavailableItems.map((item) => (
                                    <p key={item.id}>
                                        {item.product.title}:{' '}

                                        {item.product.status !== 'available'
                                            ? 'This product is unavailable.'
                                            : `Only ${item.product.stock} item(s) available. You requested ${item.quantity}.`}
                                    </p>
                                ))}

                                <button onClick={() => navigate('/cart')}>
                                    Update Cart
                                </button>
                            </div>
                        )}

                        {cartItems.map((item) => (
                            <div
                                className="checkout-item"
                                key={item.id}
                            >
                                <div>
                                    <h3>{item.product.title}</h3>

                                    <p>
                                        ₹{Number(item.product.price).toLocaleString('en-IN')}
                                        {' '}× {item.quantity}
                                    </p>
                                </div>

                                <strong>
                                    ₹{(
                                        Number(item.product.price) *
                                        item.quantity
                                    ).toLocaleString('en-IN')}
                                </strong>
                            </div>
                        ))}
                    </div>

                    <div className="checkout-total">
                        <h2>Price Details</h2>

                        <div>
                            <span>Total Items</span>
                            <span>{totalItems}</span>
                        </div>

                        <div>
                            <span>Subtotal</span>
                            <span>
                                ₹{cartTotal.toLocaleString('en-IN')}
                            </span>
                        </div>

                        <div>
                            <span>Delivery</span>
                            <span>Free</span>
                        </div>

                        <hr />

                        <h3>
                            Total Amount:
                            {' '}₹{cartTotal.toLocaleString('en-IN')}
                        </h3>

                        {orderError && (
                            <p className="cart-error">{orderError}</p>
                        )}

                        <button
                            className="place-order-btn"
                            onClick={handlePlaceOrder}
                            disabled={placingOrder || unavailableItems.length > 0}
                        >
                            {placingOrder ? 'Placing Order...' : 'Place Order'}
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Checkout;
