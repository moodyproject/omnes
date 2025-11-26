import React, { useState } from 'react';
import { useAppState } from '../context/AppState';
import ProductGrid from '../components/ProductGrid';
import RefinementPanel from '../components/RefinementPanel';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, Send, Plus } from 'lucide-react';
import axios from 'axios';

const DecisionCanvas = () => {
  const { state, dispatch } = useAppState();
  const [inputValue, setInputValue] = useState('');
  const [transitionDirection, setTransitionDirection] = useState(1); // 1 = opening refine, -1 = closing refine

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

  const handleRefine = () => {
    setTransitionDirection(1); // Opening refine (slide from right)
    dispatch({ type: 'SET_UI_MODE', payload: 'refine' });
  };

  const handleRefinementSubmit = async (filters) => {
    setTransitionDirection(-1); // Closing refine after applying filters
    dispatch({ type: 'SET_LOADING', payload: true });

    try {
      // Call API with refinement context
      const response = await axios.post('http://localhost:3000/query-llm', {
        text: state.currentQuery || state.userQuery,
        context: {
          uiMode: 'refine',
          userQuery: state.currentQuery || state.userQuery,
          filters: filters
        }
      });

      // Update canvas with refined products (this will set uiMode based on response_type)
      dispatch({
        type: 'SET_LLM_RESPONSE',
        payload: response.data
      });
      // Refinement panel will automatically close because uiMode changes to 'grid' or 'single'
    } catch (error) {
      console.error('Error refining products:', error);
      dispatch({ type: 'SET_ERROR', payload: error.message });
      dispatch({ type: 'SET_LOADING', payload: false });
      // On error, close refinement panel
      const previousMode = state.currentProducts.length === 1 ? 'single' : 'grid';
      dispatch({ type: 'SET_UI_MODE', payload: previousMode });
    }
  };

  const handleRefinementClose = () => {
    // Return to previous mode (grid or single)
    setTransitionDirection(-1); // Closing refine (slide to left)
    const previousMode = state.currentProducts.length === 1 ? 'single' : 'grid';
    dispatch({ type: 'SET_UI_MODE', payload: previousMode });
  };

  const handleDefine = () => {
    dispatch({ type: 'TOGGLE_DEFINE_SELECTION_MODE' });
  };

  const handleNewChat = () => {
    dispatch({ type: 'CREATE_NEW_CHAT' });
    setInputValue('');
  };

  // Loading indicator component
  const LoadingIndicator = () => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="loading-indicator"
    >
      <div style={{ width: '2rem', height: '2rem', borderRadius: '9999px', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ display: 'flex', gap: '0.25rem' }}>
          <div className="animate-bounce" style={{ width: '0.25rem', height: '0.25rem', background: 'rgba(255,255,255,0.5)', borderRadius: '9999px', animationDelay: '0ms' }} />
          <div className="animate-bounce" style={{ width: '0.25rem', height: '0.25rem', background: 'rgba(255,255,255,0.5)', borderRadius: '9999px', animationDelay: '150ms' }} />
          <div className="animate-bounce" style={{ width: '0.25rem', height: '0.25rem', background: 'rgba(255,255,255,0.5)', borderRadius: '9999px', animationDelay: '300ms' }} />
        </div>
      </div>
    </motion.div>
  );

  // Text response component
  const TextResponse = ({ message }) => (
    <div className="empty-state animate-fade-in">
      <div style={{ 
        padding: '2rem', 
        background: 'rgba(255,255,255,0.05)', 
        borderRadius: '1rem', 
        border: '1px solid rgba(255,255,255,0.1)',
        maxWidth: '32rem',
        textAlign: 'center'
      }}>
        <Sparkles size={32} color="rgba(255,255,255,0.8)" style={{ margin: '0 auto 1rem' }} />
        <p style={{ color: '#f3f4f6', fontSize: '1.125rem', lineHeight: '1.6' }}>
          {message || "I can help you find products. Try searching for 'headphones', 'sony', or 'shoes'."}
        </p>
      </div>
    </div>
  );

  // Empty state component
  const EmptyState = () => (
    <div className="empty-state animate-fade-in">
      <div style={{ width: '4rem', height: '4rem', background: 'rgba(255,255,255,0.05)', borderRadius: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem', border: '1px solid rgba(255,255,255,0.1)' }}>
        <Sparkles size={32} color="rgba(255,255,255,0.8)" />
      </div>
      <div className="suggestion-grid">
        {['Best laptops under $1500', 'Compare noise cancelling headphones', 'Latest smartphones 2024', 'Running shoes for marathon training', 'Smartwatch with GPS tracking', 'Gift ideas for tech lovers'].map((suggestion, idx) => (
          <button
            key={suggestion}
            onClick={() => setInputValue(suggestion)}
            className="suggestion-btn"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="decision-canvas-wrapper font-display">
      {/* Canvas Container */}
      <div className="canvas-container">
        {/* Canvas Area */}
        <div className={`canvas-area ${state.uiMode === 'refine' ? 'canvas-area-refine' : ''}`}>
          <AnimatePresence mode="popLayout" initial={false}>
            {state.uiMode === 'refine' ? (
              <motion.div
                key="refine"
                custom={transitionDirection}
                variants={{
                  enter: (direction) => ({
                    x: direction > 0 ? '100%' : '-100%',
                    opacity: 0,
                    scale: 0.95,
                    filter: 'blur(8px)',
                    zIndex: 0
                  }),
                  center: {
                    zIndex: 1,
                    x: 0,
                    opacity: 1,
                    scale: 1,
                    filter: 'blur(0px)'
                  },
                  exit: (direction) => ({
                    zIndex: 0,
                    x: direction < 0 ? '100%' : '-100%',
                    opacity: 0,
                    scale: 0.95,
                    filter: 'blur(8px)'
                  })
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                  scale: { duration: 0.2 },
                  filter: { duration: 0.2 }
                }}
                className="canvas-transition-wrapper"
              >
                <RefinementPanel
                  fields={state.refinementOptions}
                  onSubmit={handleRefinementSubmit}
                  onClose={handleRefinementClose}
                />
              </motion.div>
            ) : state.loading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="canvas-loading"
              >
                <LoadingIndicator />
              </motion.div>
            ) : state.uiMode === 'grid' && state.currentProducts.length > 0 ? (
              <motion.div
                key={`grid-${state.currentProducts.map(p => p.name).join('-')}`}
                custom={transitionDirection}
                variants={{
                  enter: (direction) => ({
                    x: direction > 0 ? '-100%' : '100%',
                    opacity: 0,
                    scale: 0.95,
                    filter: 'blur(8px)',
                    zIndex: 0
                  }),
                  center: {
                    zIndex: 1,
                    x: 0,
                    opacity: 1,
                    scale: 1,
                    filter: 'blur(0px)'
                  },
                  exit: (direction) => ({
                    zIndex: 0,
                    x: direction < 0 ? '-100%' : '100%',
                    opacity: 0,
                    scale: 0.95,
                    filter: 'blur(8px)'
                  })
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                  scale: { duration: 0.2 },
                  filter: { duration: 0.2 }
                }}
                className="canvas-content canvas-transition-wrapper"
              >
                <ProductGrid 
                  products={state.currentProducts} 
                  onRefine={handleRefine}
                  onDefine={handleDefine}
                />
              </motion.div>
            ) : state.uiMode === 'single' && state.currentProducts.length > 0 ? (
              <motion.div
                key={`single-${state.currentProducts[0]?.name}`}
                custom={transitionDirection}
                variants={{
                  enter: (direction) => ({
                    x: direction > 0 ? '-100%' : '100%',
                    opacity: 0,
                    scale: 0.95,
                    filter: 'blur(8px)',
                    zIndex: 0
                  }),
                  center: {
                    zIndex: 1,
                    x: 0,
                    opacity: 1,
                    scale: 1,
                    filter: 'blur(0px)'
                  },
                  exit: (direction) => ({
                    zIndex: 0,
                    x: direction < 0 ? '-100%' : '100%',
                    opacity: 0,
                    scale: 0.95,
                    filter: 'blur(8px)'
                  })
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                  scale: { duration: 0.2 },
                  filter: { duration: 0.2 }
                }}
                className="canvas-content canvas-transition-wrapper"
              >
                <ProductGrid 
                  products={state.currentProducts} 
                  onRefine={handleRefine}
                  onDefine={handleDefine}
                />
              </motion.div>
            ) : state.error ? (
              <motion.div
                key="error"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="canvas-content"
                style={{ height: '100%' }}
              >
                <div className="error-state">
                  <p style={{ color: '#ef4444', fontSize: '1rem', marginBottom: '1rem' }}>
                    Error: {state.error}
                  </p>
                  <p style={{ color: '#9ca3af', fontSize: '0.875rem' }}>
                    Make sure the server is running on http://localhost:3000
                  </p>
                </div>
              </motion.div>
            ) : state.uiMode === 'text' && state.lastLLMResponse ? (
               <motion.div
                 key="text"
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 exit={{ opacity: 0 }}
                 transition={{ duration: 0.2 }}
                 className="canvas-content"
                 style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
               >
                 <TextResponse message={state.lastLLMResponse?.message} />
               </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="canvas-content"
                style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <EmptyState />
              </motion.div>
            )}
          </AnimatePresence>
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

export default DecisionCanvas;
