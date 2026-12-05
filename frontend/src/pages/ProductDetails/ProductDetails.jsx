import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../services/api';
import './ProductDetails.css';

function ProductDetails() {
  const { id } = useParams();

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
    </div>
  </section>
);
}

export default ProductDetails;