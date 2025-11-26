import React from 'react';
import { ExternalLink, Check } from 'lucide-react';

const ProductCard = React.forwardRef(({ product, compact = false, cardWidth, isDefineMode = false, isSelected = false, onCardClick, onDetailView }, ref) => {
    if (!product) return null;

    const handleClick = (e) => {
        if (isDefineMode && onCardClick) {
            e.preventDefault();
            e.stopPropagation();
            onCardClick(product);
        } else if (onDetailView) {
            e.preventDefault();
            e.stopPropagation();
            onDetailView(product);
        } else if (product.url) {
            window.open(product.url, '_blank');
        }
    };

    return (
        <div 
            ref={ref}
            className={`product-card-chatgpt ${isDefineMode ? 'product-card-define-mode' : ''}`}
            style={cardWidth ? { width: `${cardWidth}px` } : {}}
            onClick={handleClick}
        >
            {/* Image Container */}
            <div className="product-image-wrapper-chatgpt">
                <img
                    src={product.image_url}
                    alt={product.name}
                    className="product-image-chatgpt"
                />
                {isDefineMode && (
                    <div className={`product-card-checkbox ${isSelected ? 'product-card-checkbox-checked' : ''}`}>
                        {isSelected && <Check size={14} />}
                    </div>
                )}
            </div>

            {/* Content Container */}
            <div className="product-content-chatgpt">
                <div className="product-source-chatgpt">
                    {product.source}
                </div>
                <h3 className="product-title-chatgpt">
                    {product.name}
                </h3>
                <div className="product-price-chatgpt">
                    {product.currency === 'USD' ? '$' : ''}{product.price}
                </div>
            </div>
        </div>
    );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;