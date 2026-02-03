import React from 'react';

const ProductCard = ({ product }) => {
    return (
        <div className="product-card">
            <div className="product-image-container">
                <img src={product.image} alt={product.title} className="product-image" />
            </div>
            <div className="product-details">
                <span className="product-category text-sans">{product.category}</span>
                <h3 className="product-title text-serif">{product.title}</h3>
                <p className="product-price text-sans">${product.price.toFixed(2)}</p>
            </div>
            <style jsx>{`
        .product-card {
          display: flex;
          flex-direction: column;
          gap: 16px;
          transition: transform 0.3s ease;
        }
        .product-card:hover {
          transform: translateY(-4px);
        }
        .product-image-container {
          width: 100%;
          aspect-ratio: 1;
          overflow: hidden;
          border-radius: var(--radius-lg);
          background-color: #f0f0f0;
        }
        .product-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .product-card:hover .product-image {
          transform: scale(1.05);
        }
        .product-category {
          font-size: 0.8rem;
          color: var(--color-accent);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 4px;
          display: block;
        }
        .product-title {
          font-size: 1.25rem;
          margin-bottom: 8px;
          color: var(--color-text-main);
        }
        .product-price {
          font-size: 1rem;
          font-weight: 500;
          color: var(--color-text-muted);
        }
      `}</style>
        </div>
    );
};

export default ProductCard;
