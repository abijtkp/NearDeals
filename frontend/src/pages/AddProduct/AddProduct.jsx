import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import '../EditProduct/EditProduct.css';

function AddProduct() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        price: '',
        location: '',
        stock: '1',
    });

    const [image, setImage] = useState(null);
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleImageChange = (e) => {
        setImage(e.target.files[0] || null);
    };


    const validateForm = () => {
        const newErrors = {};

        if (!formData.title.trim()) {
            newErrors.title = 'Product title is required.';
        } else if (formData.title.trim().length > 100) {
            newErrors.title = 'Title cannot exceed 100 characters.';
        }

        if (!formData.description.trim()) {
            newErrors.description = 'Description is required.';
        }

        const price = Number(formData.price);

        if (!formData.price.trim()) {
            newErrors.price = 'Price is required.';
        } else if (!Number.isFinite(price) || price <= 0) {
            newErrors.price = 'Price must be greater than zero.';
        } else if (!/^\d+(\.\d{1,2})?$/.test(formData.price.trim())) {
            newErrors.price = 'Enter a valid price with up to 2 decimal places.';
        } else if (price >= 100000000) {
            newErrors.price = 'Price is too high.';
        }

        if (!formData.location.trim()) {
            newErrors.location = 'Location is required.';
        } else if (formData.location.trim().length > 100) {
            newErrors.location = 'Location cannot exceed 100 characters.';
        }

        if (!formData.stock.trim()) {
            newErrors.stock = 'Stock is required.';
        } else if (!/^\d+$/.test(formData.stock.trim()) || Number(formData.stock) < 1) {
            newErrors.stock = 'Stock must be a whole number of at least 1.';
        } else if (Number(formData.stock) > 2147483647) {
            newErrors.stock = 'Stock value is too high.';
        }

        if (!image) {
            newErrors.image = 'Product image is required.';
        } else {
            const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
            const maxSize = 5 * 1024 * 1024;

            if (!allowedTypes.includes(image.type)) {
                newErrors.image = 'Only JPG, PNG and WEBP images are allowed.';
            } else if (image.size > maxSize) {
                newErrors.image = 'Image size must not exceed 5 MB.';
            }
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };


    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);

        try {
            const productData = new FormData();

            productData.append('title', formData.title.trim());
            productData.append('description', formData.description.trim());
            productData.append('price', formData.price);
            productData.append('location', formData.location.trim());
            productData.append('stock', formData.stock);
            productData.append('image', image);

            const response = await api.post('products/create/', productData);

            alert(response.data.message);
            navigate('/products');

        } catch (error) {
            console.error('Error adding product:', error);

            const backendErrors = error.response?.data;

            if (backendErrors && typeof backendErrors === 'object') {
                const formattedErrors = {};

                Object.entries(backendErrors).forEach(([field, messages]) => {
                    formattedErrors[field] = Array.isArray(messages)
                        ? messages.join(' ')
                        : String(messages);
                });

                setErrors(formattedErrors);
            } else {
                alert('Unable to add product. Please try again.');
            }
        } finally {
            setIsSubmitting(false);
        }
    };


    
    return (
        <section className="edit-product">
            <div className="container">
                <h1>Add a Product</h1>
                <p>Share a product with your local community.</p>

                <form className="add-product-form" onSubmit={handleSubmit}>
                    <div className="form-group form-full">
                        <label htmlFor="title">Product Title</label>
                       <input
                            type="text"
                            id="title"
                            name="title"
                            placeholder="Enter product title"
                            value={formData.title}
                            onChange={handleChange}
                        />

                        {errors.title && <p className="field-error">{errors.title}</p>}

                    </div>

                    <div className="form-group">
                        <label htmlFor="description">Description</label>
                        <textarea
                            id="description"
                            name="description"
                            placeholder="Describe your product"
                            value={formData.description}
                            onChange={handleChange}
                            rows="5"
                        />

                        {errors.description && <p className="field-error">{errors.description}</p>}

                    </div>

                    <div className="form-group">
                        <label htmlFor="price">Price (₹)</label>
                        <input
                            type="number"
                            id="price"
                            name="price"
                            placeholder="Enter price"
                            value={formData.price}
                            min="0.01"
                            step="0.01"
                            onChange={handleChange}
                        />

                        {errors.price && <p className="field-error">{errors.price}</p>}

                    </div>

                    <div className="form-group">
                        <label htmlFor="location">Location</label>
                        <input
                            type="text"
                            id="location"
                            name="location"
                            placeholder="Enter your location"
                            value={formData.location}
                            onChange={handleChange}
                        />

                        {errors.location && <p className="field-error">{errors.location}</p>}

                    </div>

                    <div className="form-group">
                        <label htmlFor="stock">Stock</label>
                        <input
                            type="number"
                            id="stock"
                            name="stock"
                            placeholder="Enter available quantity"
                            min="1"
                            step="1"
                            value={formData.stock}
                            onChange={handleChange}
                        />

                        {errors.stock && <p className="field-error">{errors.stock}</p>}

                    </div>

                    <div className="form-group">
                        <label htmlFor="image">Product Image</label>
                        <input
                            type="file"
                            id="image"
                            name="image"
                            accept=".jpg,.jpeg,.png,.webp"
                            onChange={handleImageChange}
                        />

                        {errors.image && <p className="field-error">{errors.image}</p>}

                    </div>

                    <button
                        type="submit"
                        className="submit-product-btn"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? 'Adding Product...' : 'Add Product'}
                    </button>

                </form>
            </div>
        </section>
    );

}

export default AddProduct;
