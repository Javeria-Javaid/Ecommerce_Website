import React, { useState } from 'react';
import { useProducts } from '../context/ProductContext';
import ProductForm from '../components/ProductForm';

const Admin = () => {
    const { products, addProduct, updateProduct, deleteProduct } = useProducts();
    const [isEditing, setIsEditing] = useState(false);
    const [currentProduct, setCurrentProduct] = useState(null);

    const handleAddClick = () => {
        setCurrentProduct(null);
        setIsEditing(true);
    };

    const handleEditClick = (product) => {
        setCurrentProduct(product);
        setIsEditing(true);
    };

    const handleDeleteClick = (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            deleteProduct(id);
        }
    };

    const handleSubmit = (formData) => {
        if (currentProduct) {
            updateProduct(currentProduct.id, formData);
        } else {
            addProduct(formData);
        }
        setIsEditing(false);
        setCurrentProduct(null);
    };

    const handleCancel = () => {
        setIsEditing(false);
        setCurrentProduct(null);
    };

    return (
        <div className="admin-page container section-padding">
            <div className="admin-header">
                <h1 className="text-serif">Product Management</h1>
                {!isEditing && (
                    <button onClick={handleAddClick} className="btn btn-primary">
                        + Add New Product
                    </button>
                )}
            </div>

            {isEditing ? (
                <div className="form-container">
                    <h2 className="text-serif mb-4">{currentProduct ? 'Edit Product' : 'Add New Product'}</h2>
                    <ProductForm
                        onSubmit={handleSubmit}
                        initialData={currentProduct}
                        onCancel={handleCancel}
                    />
                </div>
            ) : (
                <div className="product-list">
                    <div className="list-header text-sans">
                        <span>Image</span>
                        <span>Product Name</span>
                        <span>Price</span>
                        <span>Category</span>
                        <span>Actions</span>
                    </div>
                    {products.length === 0 ? (
                        <p className="no-products text-sans">No products found. Add one to get started.</p>
                    ) : (
                        products.map(product => (
                            <div key={product.id} className="list-item">
                                <div className="item-image">
                                    <img src={product.image} alt={product.title} />
                                </div>
                                <div className="item-details">
                                    <h3 className="text-serif">{product.title}</h3>
                                </div>
                                <div className="item-price text-sans">${product.price.toFixed(2)}</div>
                                <div className="item-category text-sans">{product.category}</div>
                                <div className="item-actions">
                                    <button onClick={() => handleEditClick(product)} className="action-btn edit" title="Edit">
                                        Edit
                                    </button>
                                    <button onClick={() => handleDeleteClick(product.id)} className="action-btn delete" title="Delete">
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}

            <style jsx>{`
        .admin-page {
          min-height: 80vh;
        }
        .admin-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 40px;
        }
        .form-container {
          max-width: 800px;
          margin: 0 auto;
        }
        .mb-4 { margin-bottom: 24px; }
        
        .product-list {
          background: white;
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0,0,0,0.05);
        }
        .list-header {
          display: grid;
          grid-template-columns: 80px 2fr 1fr 1fr 120px;
          padding: 20px 24px;
          background: #f9f9f9;
          font-weight: 600;
          color: var(--color-text-muted);
          border-bottom: 1px solid #eee;
        }
        .list-item {
          display: grid;
          grid-template-columns: 80px 2fr 1fr 1fr 120px;
          align-items: center;
          padding: 16px 24px;
          border-bottom: 1px solid #eee;
          transition: background 0.2s;
        }
        .list-item:last-child {
          border-bottom: none;
        }
        .list-item:hover {
          background: #fcfcfc;
        }
        .item-image img {
          width: 50px;
          height: 50px;
          border-radius: 8px;
          object-fit: cover;
        }
        .item-details h3 {
          font-size: 1rem;
          margin: 0;
        }
        .action-btn {
          border: none;
          background: none;
          cursor: pointer;
          font-size: 0.9rem;
          font-weight: 500;
          padding: 6px 12px;
          border-radius: 4px;
          transition: all 0.2s;
        }
        .action-btn.edit {
          color: var(--color-text-main);
          background: #f0f0f0;
          margin-right: 8px;
        }
        .action-btn.edit:hover {
          background: #e0e0e0;
        }
        .action-btn.delete {
          color: #d32f2f;
          background: #ffebee;
        }
        .action-btn.delete:hover {
          background: #ffcdd2;
        }
        .no-products {
          padding: 40px;
          text-align: center;
          color: var(--color-text-muted);
        }
        @media (max-width: 768px) {
          .list-header, .list-item {
            grid-template-columns: 60px 1fr 1fr;
            gap: 10px;
          }
          .list-header span:nth-child(4),
          .list-item .item-category {
            display: none;
          }
        }
      `}</style>
        </div>
    );
};

export default Admin;
