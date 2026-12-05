import { useEffect, useState } from 'react';
import { MapPin, ArrowRight } from 'lucide-react';
import api from '../../services/api';
import './FeatureProducts.css';
import { useNavigate } from 'react-router-dom';


function FeatureProducts({ searchTerm, location }) {
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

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

    const filteredProducts = products.filter((product) => {
        const search = searchTerm.toLowerCase().trim();
        const selectedLocation = location.toLowerCase().trim();

        const matchesSearch =
            product.title.toLowerCase().includes(search) ||
            product.description.toLowerCase().includes(search);

        const matchesLocation =
            product.location.toLowerCase().includes(selectedLocation);

        return matchesSearch && matchesLocation;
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
