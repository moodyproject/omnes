import React, { useState } from 'react';
import { useAppState } from '../context/AppState';
import { motion } from 'framer-motion';
import { ShoppingBag, X, ExternalLink, Send, Plus } from 'lucide-react';
import axios from 'axios';

const HistoryPage = () => {
    const { state, dispatch } = useAppState();
    const [inputValue, setInputValue] = useState('');

    const handleRemoveFromSelection = (product) => {
        dispatch({ type: 'REMOVE_FROM_SELECTION', payload: product });
    };

    const handleClearAll = () => {
        dispatch({ type: 'CLEAR_SELECTION' });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        const query = inputValue.trim();
        console.log('Submitting query:', query);
        
        // Update chat title if this is a new chat or first query
        if (state.activeChatId) {
            const activeChat = state.chats.find(chat => chat.id === state.activeChatId);
            // Update title if it's still "New Chat" or empty
            if (!activeChat || activeChat.title === 'New Chat' || !activeChat.title) {
                // Use first 50 characters of query as title
                const title = query.length > 50 ? query.substring(0, 50) + '...' : query;
                dispatch({ type: 'UPDATE_CHAT_TITLE', payload: { chatId: state.activeChatId, title } });
            }
        }
        
        // Add query to history
        dispatch({ type: 'ADD_QUERY_TO_HISTORY', payload: query });
        dispatch({ type: 'SET_QUERY', payload: query });
        dispatch({ type: 'SET_LOADING', payload: true });
        dispatch({ type: 'SET_ERROR', payload: null }); // Clear any previous errors
        
        setInputValue('');

        try {
            // Call API endpoint
            const response = await axios.post('http://localhost:3000/query-llm', {
                text: query,
                context: null
            });

            console.log('API Response:', response.data);

            // Dispatch response to update state
            dispatch({
                type: 'SET_LLM_RESPONSE',
                payload: response.data
            });
        } catch (error) {
            console.error('Error calling LLM API:', error);
            if (error.response) {
                console.error('Response error:', error.response.data);
            } else if (error.request) {
                console.error('No response received. Is the server running?');
            }
            dispatch({ type: 'SET_ERROR', payload: error.message });
            dispatch({ type: 'SET_LOADING', payload: false });
        }
    };

    const handleNewChat = () => {
        dispatch({ type: 'CREATE_NEW_CHAT' });
        setInputValue('');
    };

    const ComparisonCard = ({ product, index }) => {
        return (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 + 0.1 }}
                className="comparison-card glass-panel"
            >
                <button
                    onClick={() => handleRemoveFromSelection(product)}
                    className="comparison-card-remove"
                    aria-label="Remove from selection"
                >
                    <X size={18} />
                </button>
                
                <div className="comparison-card-image">
                    <img
                        src={product.image_url}
                        alt={product.name}
                    />
                </div>

                <div className="comparison-card-content">
                    <div className="comparison-card-source">
                        {product.source}
                    </div>
                    
                    <h3 className="comparison-card-title">
                        {product.name}
                    </h3>

                    <div className="comparison-card-price">
                        {product.currency === 'USD' ? '$' : ''}{product.price?.toFixed(2)}
                    </div>

                    {product.description && (
                        <div className="comparison-card-description">
                            <p>{product.description}</p>
                        </div>
                    )}

                    {product.url && (
                        <a
                            href={product.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="comparison-card-link"
                        >
                            <ExternalLink size={14} />
                            View Product
                        </a>
                    )}

                    {/* Display all other available fields */}
                    <div className="comparison-card-details">
                        {product.brand && (
                            <div className="comparison-card-detail-item">
                                <span className="detail-label">Brand:</span>
                                <span className="detail-value">{product.brand}</span>
                            </div>
                        )}
                        {product.category && (
                            <div className="comparison-card-detail-item">
                                <span className="detail-label">Category:</span>
                                <span className="detail-value">{product.category}</span>
                            </div>
                        )}
                        {product.rating && (
                            <div className="comparison-card-detail-item">
                                <span className="detail-label">Rating:</span>
                                <span className="detail-value">{product.rating}/5</span>
                            </div>
                        )}
                        {product.features && (
                            <div className="comparison-card-detail-item">
                                <span className="detail-label">Features:</span>
                                <span className="detail-value">{Array.isArray(product.features) ? product.features.join(', ') : product.features}</span>
                            </div>
                        )}
                        {product.availability && (
                            <div className="comparison-card-detail-item">
                                <span className="detail-label">Availability:</span>
                                <span className="detail-value">{product.availability}</span>
                            </div>
                        )}
                        {product.condition && (
                            <div className="comparison-card-detail-item">
                                <span className="detail-label">Condition:</span>
                                <span className="detail-value">{product.condition}</span>
                            </div>
                        )}
                    </div>
                </div>
            </motion.div>
        );
    };

    return (
        <div className="decision-canvas-wrapper font-display">
            <div className="canvas-container">
                <div className="canvas-area canvas-area-comparison">
                    <div className="comparison-header">
                        <h2 className="refinement-title">Current Selection</h2>
                        {state.selectedProducts.length > 0 && (
                            <button
                                onClick={handleClearAll}
                                className="clear-selection-button"
                            >
                                Clear All
                            </button>
                        )}
                    </div>
                    
                    {state.selectedProducts.length === 0 ? (
                        <div className="history-empty-state">
                            <ShoppingBag size={32} color="rgba(255,255,255,0.3)" />
                            <p className="history-empty-text">No products selected</p>
                            <p style={{ fontSize: '0.875rem', color: '#6b7280', marginTop: '0.5rem' }}>
                                Click "Define Selection" to add products for comparison
                            </p>
                        </div>
                    ) : (
                        <div className="comparison-grid-container">
                            <div className="comparison-grid-scrollable">
                                <div className="comparison-grid-row">
                                    {state.selectedProducts.map((product, index) => (
                                        <ComparisonCard key={`${product.name}-${product.url}-${index}`} product={product} index={index} />
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
            {/* Input Area - Outside Canvas */}
            <div className="input-wrapper">
                <div className="input-container">
                    <form onSubmit={handleSubmit} style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <button
                            type="button"
                            onClick={handleNewChat}
                            className="new-chat-btn"
                            title="New Chat"
                        >
                            <Plus size={18} />
                        </button>
                        <div style={{ position: 'relative', flex: 1 }}>
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                placeholder="Message Omnes..."
                                className="chat-input"
                            />
                            <button
                                type="submit"
                                disabled={!inputValue.trim() || state.loading}
                                className="send-btn"
                            >
                                <Send size={16} />
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default HistoryPage;
