import { useLocation, useNavigate } from 'react-router-dom';
import './OrderConfirmation.css';

function OrderConfirmation() {
    const location = useLocation();
    const navigate = useNavigate();

    const order = location.state?.order;

    if (!order) {
        return (
            <section className="order-confirmation-page">
                <div className="container">
                    <h2>Order details not found.</h2>

                    <button onClick={() => navigate('/')}>
                        Continue Shopping
                    </button>
                </div>
            </section>
        );
    }

    return (
        <section className="order-confirmation-page">
            <div className="container">
                <div className="order-confirmation-card">
                    <h1>Order Placed Successfully!</h1>

                    <p>Thank you for shopping with NearDeals.</p>

                    <h2>Order #{order.id}</h2>


                    <div className="confirmation-items">
                        {order.items.map((item) => (
                            <div key={item.id}>
                                <span>
                                    {item.product_title} × {item.quantity}
                                </span>

                                <strong>
                                    ₹{Number(item.subtotal).toLocaleString('en-IN')}
                                </strong>
                            </div>
                        ))}
                    </div>

                    <h3>
                        Total Amount: ₹
                        {Number(order.total_amount).toLocaleString('en-IN')}
                    </h3>

                    <button onClick={() => navigate('/')}>
                        Continue Shopping
                    </button>
                </div>
            </div>
        </section>
    );
}

export default OrderConfirmation;
