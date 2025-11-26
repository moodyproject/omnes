import React, { useState, useMemo, useRef, useEffect } from 'react';
import ProductCard from './ProductCard';
import ProductDetailView from './ProductDetailView';
import { SlidersHorizontal, PenTool } from 'lucide-react';
import { useAppState } from '../context/AppState';

const ProductGrid = ({ products, onRefine, onDefine }) => {
    const { state, dispatch } = useAppState();
    const [sortBy, setSortBy] = useState('relevance');
    const [cardWidth, setCardWidth] = useState(110);
    const [scrollableHeight, setScrollableHeight] = useState(null);
    const [activeFilterPills, setActiveFilterPills] = useState(new Set());
    const containerRef = useRef(null);
    const cardRef = useRef(null);
    const scrollableContainerRef = useRef(null);

    const filterPillLabels = ["Price", "Brand", "Rating", "Condition", "Availability", "Features"];

    const sortedProducts = useMemo(() => {
        const sorted = [...products];
        switch(sortBy) {
            case 'price-low':
                return sorted.sort((a, b) => a.price - b.price);
            case 'price-high':
                return sorted.sort((a, b) => b.price - a.price);
            case 'name':
                return sorted.sort((a, b) => a.name.localeCompare(b.name));
            default:
                return sorted;
        }
    }, [products, sortBy]);

    useEffect(() => {
        const calculateCardWidth = () => {
            if (!containerRef.current || !products || products.length === 0) return;

            const container = containerRef.current;
            const containerWidth = container.offsetWidth;
            
            // Gap between cards: 0.75rem = 12px
            const gapSize = 12;
            const minCardWidth = 100;
            const maxCardWidth = 300;
            const productCount = products.length;

            // Calculate optimal number of columns based on product count and container width
            // Strategy: maximize card size while efficiently using available space
            let bestColumns = 1;
            let bestCardWidth = 0;
            
            // Determine maximum columns based on product count
            // For few products, use fewer columns; for many, allow more
            const maxColumns = Math.min(productCount, productCount <= 4 ? productCount : 6);
            
            for (let cols = 1; cols <= maxColumns; cols++) {
                const totalGapWidth = gapSize * (cols - 1);
                const availableWidth = containerWidth - totalGapWidth;
                
                if (availableWidth <= 0) continue;
                
                const cardWidthForCols = availableWidth / cols;
                
                // Clamp the calculated width to our bounds
                const clampedWidth = Math.max(minCardWidth, Math.min(maxCardWidth, cardWidthForCols));
                
                // Score this configuration: prefer larger cards that use space efficiently
                // For single product, prioritize using max width
                if (productCount === 1) {
                    bestCardWidth = Math.min(maxCardWidth, cardWidthForCols);
                    bestColumns = 1;
                    break;
                }
                
                // For multiple products, find the configuration with the largest valid card width
                if (clampedWidth > bestCardWidth) {
                    bestColumns = cols;
                    bestCardWidth = clampedWidth;
                }
                
                // If we've reached max card width, stop (fewer columns = larger cards)
                if (cardWidthForCols >= maxCardWidth) {
                    break;
                }
            }
            
            // Fallback: ensure we have a valid width
            if (bestCardWidth < minCardWidth) {
                bestCardWidth = minCardWidth;
            }
            
            setCardWidth(bestCardWidth);
        };

        calculateCardWidth();

        // Use ResizeObserver to recalculate on container size changes
        const resizeObserver = new ResizeObserver(() => {
            calculateCardWidth();
        });

        if (containerRef.current) {
            resizeObserver.observe(containerRef.current);
        }

        // Also listen to window resize as fallback
        window.addEventListener('resize', calculateCardWidth);

        return () => {
            resizeObserver.disconnect();
            window.removeEventListener('resize', calculateCardWidth);
        };
    }, [products]);

    // Calculate scrollable container height to show exactly 2 rows
    useEffect(() => {
        const calculateScrollableHeight = () => {
            if (!cardRef.current || !containerRef.current || !products || products.length === 0) {
                return;
            }

            // Wait for card to render and measure its actual height
            const measureCard = () => {
                const cardElement = cardRef.current;
                const scrollableContainer = scrollableContainerRef.current;
                
                if (!cardElement || !scrollableContainer || cardElement.offsetHeight === 0) {
                    // Card not rendered yet, try again
                    setTimeout(measureCard, 50);
                    return;
                }

                // Get actual computed values
                const cardHeight = cardElement.offsetHeight;
                const computedStyle = window.getComputedStyle(scrollableContainer);
                const paddingTop = parseFloat(computedStyle.paddingTop) || 8; // 0.5rem default
                const paddingBottom = parseFloat(computedStyle.paddingBottom) || 8; // 0.5rem default
                const totalPadding = paddingTop + paddingBottom;
                
                // Get actual gap from computed style (0.75rem = 12px)
                const gapSize = 12; // 0.75rem between cards
                
                // Calculate height for exactly 2 rows
                // With box-sizing: border-box, height includes padding
                // So: height = (card height * 2) + (gap between rows * 1) + padding
                // This ensures exactly 2 cards are perfectly visible
                const twoRowsContentHeight = (cardHeight * 2) + gapSize + totalPadding;
                
                setScrollableHeight(twoRowsContentHeight);
            };

            measureCard();
        };

        // Calculate after card width is set and cards are rendered
        if (cardWidth > 0 && sortedProducts.length > 0) {
            // Use requestAnimationFrame to ensure DOM is ready
            requestAnimationFrame(() => {
                setTimeout(calculateScrollableHeight, 50);
            });
        }

        // Recalculate on resize
        const resizeObserver = new ResizeObserver(() => {
            setTimeout(calculateScrollableHeight, 50);
        });

        if (containerRef.current) {
            resizeObserver.observe(containerRef.current);
        }

        window.addEventListener('resize', () => {
            setTimeout(calculateScrollableHeight, 50);
        });

        return () => {
            resizeObserver.disconnect();
            window.removeEventListener('resize', calculateScrollableHeight);
        };
    }, [cardWidth, sortedProducts, products]);


    const handleCardClick = (product) => {
        if (state.isDefineSelectionMode) {
            const isSelected = state.selectedProducts.some(
                p => p.name === product.name && p.url === product.url
            );
            if (isSelected) {
                dispatch({ type: 'REMOVE_FROM_SELECTION', payload: product });
            } else {
                dispatch({ type: 'ADD_TO_SELECTION', payload: product });
            }
        }
    };

    const handleDetailView = (product) => {
        dispatch({ type: 'SET_PRODUCT_DETAIL', payload: product });
    };

    const handleBackToGrid = () => {
        dispatch({ type: 'CLEAR_PRODUCT_DETAIL' });
    };

    const isProductSelected = (product) => {
        return state.selectedProducts.some(
            p => p.name === product.name && p.url === product.url
        );
    };

    const handleFilterPillClick = (pillLabel) => {
        setActiveFilterPills(prev => {
            const newSet = new Set(prev);
            if (newSet.has(pillLabel)) {
                newSet.delete(pillLabel);
            } else {
                newSet.add(pillLabel);
            }
            return newSet;
        });
    };

    if (!products || products.length === 0) return null;

    // Show detail view if a product is selected
    if (state.selectedProductDetail) {
        return (
            <div className="product-grid-container-chatgpt product-detail-container">
                <ProductDetailView 
                    product={state.selectedProductDetail} 
                    onBack={handleBackToGrid}
                />
            </div>
        );
    }

    return (
        <div className={`product-grid-container-chatgpt ${state.isDefineSelectionMode ? 'define-selection-mode-active' : ''}`}>
            <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                marginBottom: '0.5rem', 
                width: '100%',
                padding: '0 0.5rem',
                flexShrink: 0
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ 
                        color: 'var(--text-secondary)', 
                        fontSize: '0.875rem',
                        fontWeight: 500
                    }}>
                        {products.length} {products.length === 1 ? 'product' : 'products'} found
                    </span>
                    {state.isDefineSelectionMode && (
                        <span style={{ 
                            color: 'var(--text-primary)', 
                            fontSize: '0.875rem',
                            fontWeight: 500
                        }}>
                            {state.selectedProducts.length} selected
                        </span>
                    )}
                </div>
                <select 
                    value={sortBy} 
                    onChange={(e) => setSortBy(e.target.value)}
                    style={{
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid var(--border-light)',
                        borderRadius: '0.5rem',
                        padding: '0.5rem 2rem 0.5rem 0.75rem',
                        color: 'var(--text-primary)',
                        fontSize: '0.875rem',
                        cursor: 'pointer',
                        outline: 'none',
                        transition: 'all 0.2s ease',
                        fontFamily: 'Inter, sans-serif'
                    }}
                    onFocus={(e) => {
                        e.target.style.borderColor = 'var(--accent-primary)';
                        e.target.style.background = 'rgba(255,255,255,0.08)';
                    }}
                    onBlur={(e) => {
                        e.target.style.borderColor = 'var(--border-light)';
                        e.target.style.background = 'rgba(255,255,255,0.05)';
                    }}
                >
                    <option value="relevance">Sort by Relevance</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="name">Name: A to Z</option>
                </select>
            </div>
            
            <div 
                ref={scrollableContainerRef}
                className="product-grid-scrollable-content"
                style={{ 
                    ...(scrollableHeight ? { 
                        height: `${scrollableHeight}px`, 
                        maxHeight: `${scrollableHeight}px`
                    } : {})
                }}
            >
                <div 
                    ref={containerRef}
                    className="product-row-chatgpt"
                    style={{ 
                        '--card-width': `${cardWidth}px`
                    }}
                >
                    {sortedProducts.map((product, index) => (
                        <ProductCard 
                            key={index} 
                            ref={index === 0 ? cardRef : null}
                            product={product} 
                            compact={true}
                            cardWidth={cardWidth}
                            isDefineMode={state.isDefineSelectionMode}
                            isSelected={isProductSelected(product)}
                            onCardClick={handleCardClick}
                            onDetailView={handleDetailView}
                        />
                    ))}
                </div>
            </div>

            <div className="product-grid-filter-pills-container">
                <div className="pill-filters-grid">
                    {filterPillLabels.map((label) => (
                        <button
                            key={label}
                            onClick={() => handleFilterPillClick(label)}
                            className={`filter-pill ${activeFilterPills.has(label) ? 'active' : ''}`}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="product-grid-actions-chatgpt" style={{ flexShrink: 0, display: 'flex', gap: '0.5rem' }}>
                <button
                    onClick={onRefine}
                    className="refine-button-chatgpt"
                >
                    <SlidersHorizontal className="refine-button-icon" />
                    Refine Selection
                </button>
                <button
                    onClick={onDefine}
                    className={`refine-button-chatgpt ${state.isDefineSelectionMode ? 'refine-button-active' : ''}`}
                >
                    <PenTool className="refine-button-icon" />
                    {state.isDefineSelectionMode ? 'Exit Selection' : 'Define Selection'}
                </button>
            </div>
        </div>
    );
};

export default ProductGrid;