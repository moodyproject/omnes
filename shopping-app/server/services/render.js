const determineRenderComponent = (schema) => {
    switch (schema.response_type) {
        case 'single_product':
            return { component: 'ProductCardLarge', props: { product: schema.products[0] } };
        case 'product_list':
            return { component: 'ProductGrid', props: { products: schema.products, refinement: schema.refinement_fields } };
        case 'refinement_request':
            return { component: 'RefinementPanel', props: { fields: schema.refinement_fields } };
        case 'non_shopping':
        default:
            return { component: 'StandardLLMTextResponse', props: { text: "I can help you find products. Try searching for 'headphones' or 'shoes'." } };
    }
};

module.exports = { determineRenderComponent };
