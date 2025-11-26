import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, MessageSquare } from 'lucide-react';
import { useAppState } from '../context/AppState';
import { useNavigation } from '../context/NavigationContext';

const AllChatsPage = () => {
    const { state, dispatch } = useAppState();
    const { setPageDirectly } = useNavigation();
    const chats = state.chats || [];

    const handleChatClick = (chatId) => {
        // Load the chat state
        dispatch({ type: 'LOAD_CHAT', payload: chatId });
        // Navigate to canvas page (index 1)
        setPageDirectly(1);
    };

    const handleNewChat = () => {
        // Create new chat
        dispatch({ type: 'CREATE_NEW_CHAT' });
        // Navigate to canvas page (index 1)
        setPageDirectly(1);
    };

    // Update current chat state when app state changes (if there's an active chat)
    useEffect(() => {
        if (state.activeChatId) {
            dispatch({ type: 'UPDATE_CURRENT_CHAT' });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [state.userQuery, state.currentProducts, state.selectedProducts, state.lastLLMResponse, state.uiMode, state.messages]);

    return (
        <div className="decision-canvas-wrapper font-display">
            <div className="canvas-container">
                <div className="canvas-area canvas-area-chats">
                    <div className="chats-header">
                        <h2 className="refinement-title">Chats</h2>
                        <button 
                            onClick={handleNewChat}
                            className="glass-button" 
                            style={{ width: '2.5rem', height: '2.5rem', borderRadius: '9999px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                        >
                            <Plus size={20} color="white" />
                        </button>
                    </div>

                    <div className="chats-list-container">
                            {chats.length === 0 ? (
                                <div className="empty-state">
                                    <MessageSquare size={32} color="rgba(255,255,255,0.3)" style={{ marginBottom: '1rem' }} />
                                    <p style={{ color: '#9ca3af', fontSize: '0.875rem' }}>No chats yet. Start a new conversation!</p>
                                </div>
                            ) : (
                                chats.map((chat, index) => (
                                    <motion.div
                                        key={chat.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 + 0.1 }}
                                        className="list-item glass-panel"
                                        style={{ padding: '1rem', borderRadius: '1rem', cursor: 'pointer' }}
                                        onClick={() => handleChatClick(chat.id)}
                                    >
                                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                                            <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '9999px', background: 'rgba(99, 102, 241, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                                <MessageSquare size={20} color="#818cf8" />
                                            </div>
                                            <div style={{ flex: 1, minWidth: 0 }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.25rem' }}>
                                                    <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#f3f4f6', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', paddingRight: '0.5rem' }}>
                                                        {chat.title}
                                                    </h3>
                                                    <span style={{ fontSize: '0.75rem', color: '#6b7280', whiteSpace: 'nowrap' }}>{chat.date}</span>
                                                </div>
                                                <p style={{ fontSize: '0.875rem', color: '#9ca3af', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                    {chat.preview}
                                                </p>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                    </div>
                </div>
            </div>
            {/* Spacer to match input-wrapper height from DecisionCanvas */}
            <div className="input-wrapper" style={{ visibility: 'hidden', height: 'auto', minHeight: '7.75rem' }}>
                <div className="input-container">
                    <div style={{ height: '3rem', borderRadius: '1.5rem' }}></div>
                    <p style={{ textAlign: 'center', fontSize: '0.75rem', marginTop: '0.75rem', height: '1rem' }}></p>
                </div>
            </div>
        </div>
    );
};

export default AllChatsPage;
