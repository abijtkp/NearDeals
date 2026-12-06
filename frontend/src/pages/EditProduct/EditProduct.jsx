import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../services/api';
import './EditProduct.css';

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    location: '',
    status: 'available',
    stock: 1,
  });

  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    async function fetchProduct() {
        try {
            const response = await api.get(`my-products/${id}/`);

            setFormData({
                title: response.data.title,
                description: response.data.description,
                price: response.data.price,
                location: response.data.location,
                status: response.data.status,
                stock: response.data.stock,
            });
        } catch (error) {
            setErrorMessage('Unable to load product details.');
        } finally {
            setIsLoading(false);
            }
    }

    fetchProduct();
    }, [id]);

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        if (Number(formData.price) <= 0) {
            setErrorMessage('Price must be greater than zero.');
            return;
        }

        if (!Number.isInteger(Number(formData.stock)) || Number(formData.stock) < 1) {
            setErrorMessage('Stock must be a whole number greater than zero.');
            return;
        }

        setIsSubmitting(true);
        setErrorMessage('');

        try {
            await api.patch(`products/${id}/update/`, formData);

            alert('Product updated successfully!');
            navigate('/dashboard');
        } catch (error) {
            console.error('Update error:', error.response?.data);
            setErrorMessage('Unable to update product. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    }

  return (
    <section className="edit-product">
        <div className="container">
        <h1>Edit Product</h1>

        {isLoading ? (
            <p>Loading product details...</p>
        ) : (
            <form onSubmit={handleSubmit}>
                <div className="form-field form-full">
                    <label>Product Title</label>
                    <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    />
                </div>

                <div className="form-field form-full">
                    <label>Description</label>
                    <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    />
                </div>

                <div className="form-field">
                    <label>Price</label>
                    <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    />
                </div>

                <div className="form-field">
                    <label>Location</label>
                    <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    />
                </div>

                <div className="form-field">
                    <label>Available Stock</label>
                    <input
                        type="number"
                        name="stock"
                        min="1"
                        step="1"
                        value={formData.stock}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-field status-field">
                    <label>Availability Status</label>
                    <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    >
                    <option value="available">Available</option>
                    <option value="sold">Sold</option>
                    </select>
                </div>

                {errorMessage && <p className="error-message">{errorMessage}</p>}

                <div className="form-actions">
                    <button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? 'Saving...' : 'Save Changes'}
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate('/dashboard')}
                    >
                        Cancel
                    </button>
                </div>


            </form>
        )}
        </div>
    </section>
    );
}

export default EditProduct;