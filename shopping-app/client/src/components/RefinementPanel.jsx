import React, { useState, useMemo } from 'react';
import { X, Star } from 'lucide-react';

const RefinementPanel = ({ fields, onSubmit, onClose }) => {
    // Parse fields with defaults
    const brands = fields?.brand ? fields.brand.split(',').map(b => b.trim()).filter(Boolean) : [];
    const categories = fields?.category ? [fields.category] : [];
    const features = fields?.features ? (Array.isArray(fields.features) ? fields.features : fields.features.split(',').map(f => f.trim())) : [];
    const defaultPriceRange = fields?.price_range || { min: 0, max: 1000 };
    const defaultRating = fields?.rating || 0;

    // State management for all filters
    const [priceRange, setPriceRange] = useState(defaultPriceRange);
    const [selectedBrands, setSelectedBrands] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(categories[0] || '');
    const [minRating, setMinRating] = useState(defaultRating);
    const [availability, setAvailability] = useState('all');
    const [conditions, setConditions] = useState([]);
    const [selectedFeatures, setSelectedFeatures] = useState([]);

    // Calculate active filter count
    const activeFilterCount = useMemo(() => {
        let count = 0;
        if (priceRange.min !== defaultPriceRange.min || priceRange.max !== defaultPriceRange.max) count++;
        if (selectedBrands.length > 0) count++;
        if (selectedCategory) count++;
        if (minRating > 0) count++;
        if (availability !== 'all') count++;
        if (conditions.length > 0) count++;
        if (selectedFeatures.length > 0) count++;
        return count;
    }, [priceRange, selectedBrands, selectedCategory, minRating, availability, conditions, selectedFeatures, defaultPriceRange]);

    const handleBrandToggle = (brand) => {
        setSelectedBrands(prev => 
            prev.includes(brand) 
                ? prev.filter(b => b !== brand)
                : [...prev, brand]
        );
    };

    const handleConditionToggle = (condition) => {
        setConditions(prev => 
            prev.includes(condition)
                ? prev.filter(c => c !== condition)
                : [...prev, condition]
        );
    };

    const handleFeatureToggle = (feature) => {
        setSelectedFeatures(prev =>
            prev.includes(feature)
                ? prev.filter(f => f !== feature)
                : [...prev, feature]
        );
    };

    const handleClearFilters = () => {
        setPriceRange(defaultPriceRange);
        setSelectedBrands([]);
        setSelectedCategory(categories[0] || '');
        setMinRating(defaultRating);
        setAvailability('all');
        setConditions([]);
        setSelectedFeatures([]);
    };

    const handleSubmit = () => {
        onSubmit({
            price_range: priceRange,
            brand: selectedBrands.join(', '),
            category: selectedCategory,
            rating: minRating,
            availability: availability,
            condition: conditions.join(', '),
            features: selectedFeatures.join(', ')
        });
    };

    return (
        <div className="refinement-panel-container">
            <div className="refinement-panel-content">
                <div className="refinement-header">
                    <div className="refinement-title-group">
                        <h2 className="refinement-title">Refine Search</h2>
                        {activeFilterCount > 0 && (
                            <span className="active-filters-badge">{activeFilterCount} active</span>
                        )}
                    </div>
                    <button onClick={onClose} className="close-button">
                        <X size={24} />
                    </button>
                </div>

                {/* Advanced Filters View */}
                <div className="refinement-filters">
                    {/* Price Range */}
                    <div className="filter-section">
                        <div className="filter-section-header-static">
                            <h3 className="filter-section-title">Price Range</h3>
                        </div>
                        <div className="filter-section-content-static">
                            <div className="price-range-container">
                            <div className="price-input-group">
                                <label className="filter-label">Min</label>
                                <input
                                    type="number"
                                    value={priceRange.min}
                                    onChange={(e) => setPriceRange({ ...priceRange, min: parseInt(e.target.value) || 0 })}
                                    className="filter-input"
                                    min="0"
                                />
                            </div>
                            <div className="price-input-group">
                                <label className="filter-label">Max</label>
                                <input
                                    type="number"
                                    value={priceRange.max}
                                    onChange={(e) => setPriceRange({ ...priceRange, max: parseInt(e.target.value) || 0 })}
                                    className="filter-input"
                                    min="0"
                                />
                            </div>
                        </div>
                        </div>
                    </div>

                    {/* Brands */}
                    {brands.length > 0 && (
                        <div className="filter-section">
                            <div className="filter-section-header-static">
                                <h3 className="filter-section-title">Brands</h3>
                            </div>
                            <div className="filter-section-content-static">
                                <div className="checkbox-group">
                                {brands.map((brand) => (
                                    <label key={brand} className="checkbox-label">
                                        <input
                                            type="checkbox"
                                            checked={selectedBrands.includes(brand)}
                                            onChange={() => handleBrandToggle(brand)}
                                            className="filter-checkbox"
                                        />
                                        <span className="checkbox-text">{brand}</span>
                                    </label>
                                ))}
                            </div>
                            </div>
                        </div>
                    )}

                    {/* Category */}
                    {categories.length > 0 && (
                        <div className="filter-section">
                            <div className="filter-section-header-static">
                                <h3 className="filter-section-title">Category</h3>
                            </div>
                            <div className="filter-section-content-static">
                                <select
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                                className="filter-select"
                            >
                                <option value="">All Categories</option>
                                {categories.map((cat) => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                            </div>
                        </div>
                    )}

                    {/* Rating */}
                    <div className="filter-section">
                        <div className="filter-section-header-static">
                            <h3 className="filter-section-title">Minimum Rating</h3>
                        </div>
                        <div className="filter-section-content-static">
                            <div className="rating-container">
                            <div className="rating-stars">
                                {[1, 2, 3, 4, 5].map((rating) => (
                                    <button
                                        key={rating}
                                        type="button"
                                        onClick={() => setMinRating(rating === minRating ? 0 : rating)}
                                        className={`rating-star-button ${minRating >= rating ? 'active' : ''}`}
                                    >
                                        <Star 
                                            size={24} 
                                            fill={minRating >= rating ? 'currentColor' : 'none'}
                                        />
                                    </button>
                                ))}
                            </div>
                            {minRating > 0 && (
                                <span className="rating-text">{minRating}+ stars</span>
                            )}
                        </div>
                        </div>
                    </div>

                    {/* Availability */}
                    <div className="filter-section">
                        <div className="filter-section-header-static">
                            <h3 className="filter-section-title">Availability</h3>
                        </div>
                        <div className="filter-section-content-static">
                            <div className="radio-group">
                                <label className="radio-label">
                                    <input
                                        type="radio"
                                        name="availability"
                                        value="all"
                                        checked={availability === 'all'}
                                        onChange={(e) => setAvailability(e.target.value)}
                                        className="filter-radio"
                                    />
                                    <span className="radio-text">All</span>
                                </label>
                                <label className="radio-label">
                                    <input
                                        type="radio"
                                        name="availability"
                                        value="in_stock"
                                        checked={availability === 'in_stock'}
                                        onChange={(e) => setAvailability(e.target.value)}
                                        className="filter-radio"
                                    />
                                    <span className="radio-text">In Stock</span>
                                </label>
                                <label className="radio-label">
                                    <input
                                        type="radio"
                                        name="availability"
                                        value="out_of_stock"
                                        checked={availability === 'out_of_stock'}
                                        onChange={(e) => setAvailability(e.target.value)}
                                        className="filter-radio"
                                    />
                                    <span className="radio-text">Out of Stock</span>
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* Condition */}
                    <div className="filter-section">
                        <div className="filter-section-header-static">
                            <h3 className="filter-section-title">Condition</h3>
                        </div>
                        <div className="filter-section-content-static">
                            <div className="checkbox-group">
                            {['New', 'Used', 'Refurbished'].map((condition) => (
                                <label key={condition} className="checkbox-label">
                                    <input
                                        type="checkbox"
                                        checked={conditions.includes(condition)}
                                        onChange={() => handleConditionToggle(condition)}
                                        className="filter-checkbox"
                                    />
                                    <span className="checkbox-text">{condition}</span>
                                </label>
                                ))}
                        </div>
                        </div>
                    </div>

                    {/* Features/Tags */}
                    {features.length > 0 && (
                        <div className="filter-section">
                            <div className="filter-section-header-static">
                                <h3 className="filter-section-title">Features</h3>
                            </div>
                            <div className="filter-section-content-static">
                                <div className="checkbox-group">
                                {features.map((feature) => (
                                    <label key={feature} className="checkbox-label">
                                        <input
                                            type="checkbox"
                                            checked={selectedFeatures.includes(feature)}
                                            onChange={() => handleFeatureToggle(feature)}
                                            className="filter-checkbox"
                                        />
                                        <span className="checkbox-text">{feature}</span>
                                    </label>
                                ))}
                            </div>
                            </div>
                        </div>
                    )}
                </div>

                <div className="refinement-actions">
                    {activeFilterCount > 0 && (
                        <button
                            onClick={handleClearFilters}
                            className="clear-filters-button"
                        >
                            Clear All Filters
                        </button>
                    )}
                    <button
                        onClick={handleSubmit}
                        className="apply-filters-button"
                    >
                        Apply Filters
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RefinementPanel;
