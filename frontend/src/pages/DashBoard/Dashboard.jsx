import { useEffect, useState } from 'react';
import api from '../../services/api';
import './Dashboard.css';
import ProductCard from '../../components/ProductCard';
import { useNavigate } from 'react-router-dom';

function DashBoard() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchMyProducts() {
      try {
        const response = await api.get('my-products/');
        setProducts(response.data);
      } catch (error) {
        console.error('Dashboard error:', error.response?.data);
        console.error('Status code:', error.response?.status);
        console.error('Full error:', error);

        setErrorMessage('Unable to load your products. Please try again.');
      } finally {
        setIsLoading(false);
      }
    }

    fetchMyProducts();
  }, []);

  async function handleDelete(id) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this product?'
    );

    if (!confirmed) {
      return;
    }

    try {
      await api.delete(`products/${id}/delete/`);

      setProducts((previousProducts) =>
        previousProducts.filter((product) => product.id !== id)
      );

    } catch (error) {
    console.error('Delete error:', error.response?.data);
    console.error('Status code:', error.response?.status);
    alert('Unable to delete the product. Please try again.');
    }
  }

  if (isLoading) {
    return <p>Loading your products...</p>;
  }

  if (errorMessage) {
    return <p>{errorMessage}</p>;
  }

  return (
    <section className="dashboard">
      <div className="container">
        <h1>My Dashboard</h1>
        <p>Manage the products you have posted.</p>

        <div className="dashboard-products">
          {products.length === 0 ? (
            <p>You haven't posted any products yet.</p>
          ) : (
            products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onEdit={(id) => navigate(`/edit-product/${id}`)}
                onDelete={handleDelete}
              />
            ))
          )}
        </div>
      </div>
    </section>
  );
}

export default DashBoard;
