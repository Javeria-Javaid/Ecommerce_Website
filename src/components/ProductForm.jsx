import React, { useState, useEffect } from 'react';

const ProductForm = ({ onSubmit, initialData = null, onCancel }) => {
    const [formData, setFormData] = useState({
        title: '',
        price: '',
        category: '',
        image: '',
        description: ''
    });

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        }
    }, [initialData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'price' ? parseFloat(value) || '' : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="product-form">
            <div className="form-group">
                <label className="text-sans">Product Title</label>
                <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    className="form-input text-sans"
                    placeholder="e.g. Velvet Sofa"
                />
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label className="text-sans">Price ($)</label>
                    <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        required
                        min="0"
                        step="0.01"
                        className="form-input text-sans"
                        placeholder="0.00"
                    />
                </div>
                <div className="form-group">
                    <label className="text-sans">Category</label>
                    <input
                        type="text"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                        className="form-input text-sans"
                        placeholder="e.g. Furniture"
                    />
                </div>
            </div>

            <div className="form-group">
                <label className="text-sans">Image URL</label>
                <input
                    type="url"
                    name="image"
                    value={formData.image}
                    onChange={handleChange}
                    required
                    className="form-input text-sans"
                    placeholder="https://..."
                />
            </div>

            <div className="form-group">
                <label className="text-sans">Description</label>
                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="4"
                    className="form-input text-sans"
                    placeholder="Product details..."
                />
            </div>

            <div className="form-actions">
                <button type="button" onClick={onCancel} className="btn btn-outline">
                    Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                    {initialData ? 'Update Product' : 'Add Product'}
                </button>
            </div>

            <style jsx>{`
        .product-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
          background: white;
          padding: 32px;
          border-radius: var(--radius-lg);
          box-shadow: 0 4px 20px rgba(0,0,0,0.05);
        }
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .form-group label {
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--color-text-main);
        }
        .form-input {
          padding: 12px;
          border: 1px solid #e0e0e0;
          border-radius: 8px;
          font-size: 1rem;
          transition: border-color 0.2s;
          font-family: var(--font-sans);
        }
        .form-input:focus {
          outline: none;
          border-color: var(--color-accent);
        }
        .form-actions {
          display: flex;
          justify-content: flex-end;
          gap: 12px;
          margin-top: 10px;
        }
        @media (max-width: 600px) {
          .form-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
        </form>
    );
};

export default ProductForm;
