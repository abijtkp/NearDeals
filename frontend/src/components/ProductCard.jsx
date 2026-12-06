function ProductCard({ product, onEdit, onDelete }) {

  return (
    <div className="dashboard-product">
        <span className={`product-status-badge ${product.status}`}>
            {product.status === 'available' ? 'Available' : 'Sold'}
        </span>
      <img
        src={`http://127.0.0.1:8000${product.image}`}
        alt={product.title}
        className="dashboard-product-image"
      />

      <h3>{product.title}</h3>
      <p>{product.description}</p>
      <p>Price: ₹{product.price}</p>
      <p>Location: {product.location}</p>
      <p> Available Stock: {product.stock}</p>

      <div className="product-card-actions">
        <button onClick={() => onEdit(product.id)}>
          Edit
        </button>

        <button onClick={() => onDelete(product.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
