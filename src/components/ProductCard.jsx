import React from 'react';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={product.image} alt={product.title} className="product-image" loading="lazy" />
      </div>
      <div className="product-info">
        <span className="category-badge">{product.category}</span>
        <h3 className="product-title" title={product.title}>{product.title}</h3>
        <p className="product-description" title={product.description}>
          {product.description}
        </p>
        <div className="product-meta">
          <span className="product-price">{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(product.price * 83)}</span>
          <div className="rating-badge">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            </svg>
            {product.rating?.rate}
            <span className="rating-count">({product.rating?.count})</span>
          </div>
        </div>
      </div>
      <button className="add-to-cart-btn">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <path d="M16 10a4 4 0 0 1-8 0"></path>
        </svg>
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
