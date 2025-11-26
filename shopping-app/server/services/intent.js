const classifyIntent = (text) => {
    const shoppingKeywords = ['buy', 'purchase', 'price', 'cost', 'cheap', 'expensive', 'best', 'recommend', 'review', 'deal', 'sale', 'headphones', 'shoes', 'laptop', 'phone', 'watch'];
    const lowerText = text.toLowerCase();

    // Simple keyword matching for mock intent
    let matchCount = 0;
    shoppingKeywords.forEach(keyword => {
        if (lowerText.includes(keyword)) matchCount++;
    });

    // Heuristic: if match count > 0
    if (matchCount > 0) {
        return {
            intent: 'shopping',
            confidence: 0.8 + (matchCount * 0.05)
        };
    }

    return {
        intent: 'non_shopping',
        confidence: 0.9
    };
};

module.exports = { classifyIntent };
