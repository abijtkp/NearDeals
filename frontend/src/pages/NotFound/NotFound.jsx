
import { Link } from 'react-router-dom';
import './NotFound.css';

function NotFound() {
    return (
        <section className="not-found-page">

            <div className="not-found-content">

                <span className="not-found-code">404</span>

                <h1>Oops! Page not found.</h1>

                <p>
                    The page you're looking for doesn't exist,
                    may have been moved, or is temporarily unavailable.
                </p>

                <Link to="/" className="not-found-home-btn">
                    Back to Home
                </Link>

            </div>

        </section>
    );
}

export default NotFound;
