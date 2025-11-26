import React from 'react';
import { ArrowLeft, ExternalLink } from 'lucide-react';

const ProductDetailView = ({ product, onBack }) => {
    if (!product) return null;

    return (
        <div className="product-detail-view-container">
            <button 
                onClick={onBack}
                className="product-detail-back-button"
                aria-label="Back to product grid"
            >
                <ArrowLeft size={18} />
                Back
            </button>
            
            <div className="product-detail-card">
                {/* Large Image */}
                <div className="product-detail-image-wrapper">
                    <img
                        src={product.image_url}
                        alt={product.name}
                        className="product-detail-image"
                    />
                </div>

                {/* Content Section */}
                <div className="product-detail-content">
                    <div className="product-detail-source">
                        {product.source}
                    </div>
                    
                    <h1 className="product-detail-title">
                        {product.name}
                    </h1>
                    
                    <div className="product-detail-price">
                        {product.currency === 'USD' ? '$' : ''}{product.price}
                    </div>

                    {product.description && (
                        <div className="product-detail-description">
                            <h3 className="product-detail-section-title">Description</h3>
                            <p className="product-detail-description-text">{product.description}</p>
                        </div>
                    )}

                    {/* Additional Product Info */}
                    <div className="product-detail-info-grid">
                        {product.brand && (
                            <div className="product-detail-info-item">
                                <span className="product-detail-info-label">Brand</span>
                                <span className="product-detail-info-value">{product.brand}</span>
                            </div>
                        )}
                        {product.category && (
                            <div className="product-detail-info-item">
                                <span className="product-detail-info-label">Category</span>
                                <span className="product-detail-info-value">{product.category}</span>
                            </div>
                        )}
                        {product.rating && (
                            <div className="product-detail-info-item">
                                <span className="product-detail-info-label">Rating</span>
                                <span className="product-detail-info-value">{product.rating} / 5</span>
                            </div>
                        )}
                    </div>

                    {/* External Link */}
                    {product.url && (
                        <a
                            href={product.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="product-detail-link-button"
                        >
                            <ExternalLink size={18} />
                            View on {product.source}
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductDetailView;

