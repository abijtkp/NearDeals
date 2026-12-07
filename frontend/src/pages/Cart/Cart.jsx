import { useSelector, useDispatch } from 'react-redux';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import {
    updateCartQuantity,
    removeFromCart,
} from '../../features/cart/cartSlice';
import './Cart.css';

function Cart() {
    
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const cartItems = useSelector(
        (state) => state.cart.items
    );

    const loading = useSelector(
        (state) => state.cart.loading
    );

    const fetchError = useSelector(
        (state) => state.cart.fetchError
    );

    const cartTotal = cartItems.reduce(
        (total, item) =>
            total + Number(item.product.price) * item.quantity,
        0
    );

    const [error, setError] = useState('');

    const handleQuantityChange = async (item, newQuantity) => {
        if (newQuantity < 1 || newQuantity > item.product.stock) {
            return;
        }

        try {
            setError('');

            await api.patch(`cart/update/${item.id}/`, {
                quantity: newQuantity,
            });

            dispatch(
                updateCartQuantity({
                    id: item.id,
                    quantity: newQuantity,
                })
            );
        } catch (error) {
            console.error('Error updating cart quantity:', error);

            setError(
                error.response?.data?.message ||
                'Unable to update quantity. Please try again.'
            );
        }
    };

    const handleRemoveFromCart = async (itemId) => {
        try {
            setError('');

            await api.delete(`cart/remove/${itemId}/`);

            dispatch(removeFromCart(itemId));
        } catch (error) {
            console.error('Error removing cart item:', error);

            setError(
                error.response?.data?.message ||
                'Unable to remove product from cart.'
            );
        }
    };

    return (
        <section className="cart-page">
            <div className="container">
                <h1>My Cart</h1>

                {error && (
                    <p className="cart-error">
                        {error}
                    </p>
                )}

                {loading ? (
                    <p className="cart-loading">
                        Loading your cart...
                    </p>
                ) : fetchError ? (
                    <p className="cart-error">
                        {fetchError}
                    </p>
                ) : cartItems.length === 0 ? (
                    <p className="empty-cart">
                        Your cart is empty.
                    </p>
                ) : (
                    <div className="cart-items">
                        {cartItems.map((item) => (
                            <div className="cart-item" key={item.id}>
                                <div className="cart-item-image">
                                    <img
                                        src={`http://127.0.0.1:8000${item.product.image}`}
                                        alt={item.product.title}
                                    />
                                </div>

                                <div className="cart-item-info">
                                    <h3>{item.product.title}</h3>

                                    <p>
                                        ₹{Number(item.product.price).toLocaleString('en-IN')}
                                    </p>

                                    {item.product.stock === 0 ? (
                                        <p className="cart-stock-warning">
                                            This product is out of stock.
                                        </p>
                                    ) : item.quantity > item.product.stock ? (
                                        <p className="cart-stock-warning">
                                            Only {item.product.stock} item(s) currently available.
                                            Please update your quantity.
                                        </p>
                                    ) : null}

                                    <div className="cart-quantity">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleQuantityChange(item, item.quantity - 1)
                                            }
                                            disabled={item.product.stock <= 1}
                                        >
                                            -
                                        </button>

                                        <span>{item.quantity}</span>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleQuantityChange(item, item.quantity + 1)
                                            }
                                            disabled={item.quantity === 0 || item.quantity >= item.product.stock}
                                        >
                                            +
                                        </button>
                                    </div>

                                    <button
                                        type="button"
                                        className="remove-cart-btn"
                                        onClick={() => handleRemoveFromCart(item.id)}
                                    >
                                        Remove
                                    </button>

                                </div>

                                <div className="cart-item-description">   
                                     <h4>Description</h4>
                                    <p>{item.product.description}</p>
                                </div>

                                
                            </div>
                        ))}

                        <div className="cart-summary">
                            <h2>
                                Total: ₹{cartTotal.toLocaleString('en-IN')}
                            </h2>

                            <button
                                type="button"
                                className="checkout-btn"
                                onClick={() => navigate('/checkout')}
                            >
                                Proceed to Checkout
                            </button>
                        </div>
                    </div>

                    
                )}
            </div>
        </section>
    );
}

export default Cart;