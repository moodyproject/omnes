import React, { createContext, useReducer, useContext } from 'react';

const AppStateContext = createContext();

// Mock chats with initial state
const initialMockChats = [
    {
        id: 1,
        title: "Laptop recommendations",
        date: "2h ago",
        preview: "I found some great options...",
        state: {
            userQuery: "Best laptops under $1500",
            currentQuery: "Best laptops under $1500",
            messages: [{ role: 'user', content: "Best laptops under $1500", timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000) }],
            currentProducts: [],
            selectedProducts: [],
            lastLLMResponse: null,
            uiMode: 'text',
            refinementOptions: null
        }
    },
    {
        id: 2,
        title: "Summer outfit ideas",
        date: "Yesterday",
        preview: "How about these floral...",
        state: {
            userQuery: "Summer outfit ideas",
            currentQuery: "Summer outfit ideas",
            messages: [{ role: 'user', content: "Summer outfit ideas", timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000) }],
            currentProducts: [],
            selectedProducts: [],
            lastLLMResponse: null,
            uiMode: 'text',
            refinementOptions: null
        }
    },
    {
        id: 3,
        title: "Gift for mom",
        date: "Nov 18",
        preview: "Considering her hobbies...",
        state: {
            userQuery: "Gift ideas for my mom",
            currentQuery: "Gift ideas for my mom",
            messages: [{ role: 'user', content: "Gift ideas for my mom", timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000) }],
            currentProducts: [],
            selectedProducts: [],
            lastLLMResponse: null,
            uiMode: 'text',
            refinementOptions: null
        }
    },
    {
        id: 4,
        title: "Hiking gear",
        date: "Nov 15",
        preview: "Boots and backpacks...",
        state: {
            userQuery: "Hiking gear recommendations",
            currentQuery: "Hiking gear recommendations",
            messages: [{ role: 'user', content: "Hiking gear recommendations", timestamp: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000) }],
            currentProducts: [],
            selectedProducts: [],
            lastLLMResponse: null,
            uiMode: 'text',
            refinementOptions: null
        }
    }
];

const initialState = {
    userQuery: '',
    currentQuery: '', // Active search query for refinement context
    messages: [], // Array of { role: 'user', content: string, timestamp: Date } for history sidebar
    currentProducts: [], // Products currently displayed on canvas
    selectedProducts: [], // Products selected for comparison
    isDefineSelectionMode: false, // Whether user is in define selection mode
    selectedProductDetail: null, // Product selected for detail view
    lastLLMResponse: null,
    uiMode: 'text', // 'single', 'grid', 'refine', 'text'
    refinementOptions: null,
    loading: false,
    error: null,
    chats: initialMockChats, // Array of chat objects with id, title, date, preview, and full state
    activeChatId: null // ID of currently active chat
};

const appReducer = (state, action) => {
    switch (action.type) {
        case 'SET_QUERY':
            return { ...state, userQuery: action.payload, currentQuery: action.payload };
        case 'ADD_MESSAGE':
            return { ...state, messages: [...state.messages, action.payload] };
        case 'SET_LOADING':
            return { ...state, loading: action.payload };
        case 'SET_ERROR':
            return { ...state, error: action.payload };
        case 'SET_LLM_RESPONSE':
            const { response_type, refinement_fields, products } = action.payload;
            console.log('SET_LLM_RESPONSE:', { response_type, productsCount: products?.length, refinement_fields });
            let mode = 'text';
            if (response_type === 'single_product') mode = 'single';
            if (response_type === 'product_list') mode = 'grid';
            if (response_type === 'refinement_request') mode = 'refine';
            if (response_type === 'non_shopping') mode = 'text';

            const newState = {
                ...state,
                lastLLMResponse: action.payload,
                currentProducts: products || [],
                uiMode: mode,
                refinementOptions: refinement_fields,
                loading: false
            };
            console.log('New state:', { uiMode: newState.uiMode, productsCount: newState.currentProducts.length });
            return newState;
        case 'ADD_QUERY_TO_HISTORY':
            return {
                ...state,
                messages: [...state.messages, {
                    role: 'user',
                    content: action.payload,
                    timestamp: new Date()
                }]
            };
        case 'SET_UI_MODE':
            return { ...state, uiMode: action.payload };
        case 'TOGGLE_DEFINE_SELECTION_MODE':
            return { ...state, isDefineSelectionMode: !state.isDefineSelectionMode };
        case 'ADD_TO_SELECTION':
            // Check if product already exists in selection (by name and url)
            const productExists = state.selectedProducts.some(
                p => p.name === action.payload.name && p.url === action.payload.url
            );
            if (productExists) {
                return state; // Don't add duplicates
            }
            return { ...state, selectedProducts: [...state.selectedProducts, action.payload] };
        case 'REMOVE_FROM_SELECTION':
            return {
                ...state,
                selectedProducts: state.selectedProducts.filter(
                    p => !(p.name === action.payload.name && p.url === action.payload.url)
                )
            };
        case 'CLEAR_SELECTION':
            return { ...state, selectedProducts: [] };
        case 'START_NEW_CHAT':
            return { ...state, selectedProducts: [], isDefineSelectionMode: false };
        case 'SET_PRODUCT_DETAIL':
            return { ...state, selectedProductDetail: action.payload };
        case 'CLEAR_PRODUCT_DETAIL':
            return { ...state, selectedProductDetail: null };
        case 'LOAD_CHAT':
            // Load a chat's state into the current state
            const chatToLoad = state.chats.find(chat => chat.id === action.payload);
            if (chatToLoad && chatToLoad.state) {
                return {
                    ...state,
                    activeChatId: action.payload,
                    userQuery: chatToLoad.state.userQuery || '',
                    currentQuery: chatToLoad.state.currentQuery || '',
                    currentProducts: chatToLoad.state.currentProducts || [],
                    selectedProducts: chatToLoad.state.selectedProducts || [],
                    lastLLMResponse: chatToLoad.state.lastLLMResponse || null,
                    uiMode: chatToLoad.state.uiMode || 'text',
                    refinementOptions: chatToLoad.state.refinementOptions || null,
                    messages: chatToLoad.state.messages || []
                };
            }
            return { ...state, activeChatId: action.payload };
        case 'CREATE_NEW_CHAT':
            const newChatId = Date.now(); // Simple ID generation
            const newChat = {
                id: newChatId,
                title: 'New Chat',
                date: 'Now',
                preview: 'Start a new conversation...',
                state: {
                    userQuery: '',
                    currentQuery: '',
                    messages: [],
                    currentProducts: [],
                    selectedProducts: [],
                    lastLLMResponse: null,
                    uiMode: 'text',
                    refinementOptions: null
                }
            };
            return {
                ...state,
                chats: [newChat, ...state.chats],
                activeChatId: newChatId,
                userQuery: '',
                currentQuery: '',
                currentProducts: [],
                selectedProducts: [],
                lastLLMResponse: null,
                uiMode: 'text',
                refinementOptions: null,
                messages: []
            };
        case 'UPDATE_CURRENT_CHAT':
            // Update the current chat's state with current app state
            if (state.activeChatId) {
                // Generate preview from last message or query
                const lastMessage = state.messages.length > 0 
                    ? state.messages[state.messages.length - 1].content 
                    : state.userQuery || '';
                const preview = lastMessage.length > 50 
                    ? lastMessage.substring(0, 50) + '...' 
                    : lastMessage || 'Start a new conversation...';
                
                return {
                    ...state,
                    chats: state.chats.map(chat => 
                        chat.id === state.activeChatId
                            ? {
                                ...chat,
                                preview: preview,
                                state: {
                                    userQuery: state.userQuery,
                                    currentQuery: state.currentQuery,
                                    messages: state.messages,
                                    currentProducts: state.currentProducts,
                                    selectedProducts: state.selectedProducts,
                                    lastLLMResponse: state.lastLLMResponse,
                                    uiMode: state.uiMode,
                                    refinementOptions: state.refinementOptions
                                }
                            }
                            : chat
                    )
                };
            }
            return state;
        case 'UPDATE_CHAT_TITLE':
            return {
                ...state,
                chats: state.chats.map(chat =>
                    chat.id === action.payload.chatId
                        ? { ...chat, title: action.payload.title }
                        : chat
                )
            };
        default:
            return state;
    }
};

export const AppStateProvider = ({ children }) => {
    const [state, dispatch] = useReducer(appReducer, initialState);

    return (
        <AppStateContext.Provider value={{ state, dispatch }}>
            {children}
        </AppStateContext.Provider>
    );
};

export const useAppState = () => useContext(AppStateContext);
