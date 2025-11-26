const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const intentService = require('./services/intent');
const llmService = require('./services/llm');
const renderService = require('./services/render');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

// Endpoint 1: Infer Intent
app.post('/infer-intent', (req, res) => {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: 'Text is required' });
    
    const intent = intentService.classifyIntent(text);
    res.json(intent);
});

// Endpoint 2: Query LLM
app.post('/query-llm', (req, res) => {
    const { text, context } = req.body;
    if (!text) return res.status(400).json({ error: 'Text is required' });

    const response = llmService.queryLLM(text, context);
    res.json(response);
});

// Endpoint 3: Render Products (Optional based on architecture, but keeping for completeness)
// In this design, the frontend might just use the LLM response directly, 
// but if we need server-side logic for component selection, it goes here.
app.post('/render-products', (req, res) => {
    const { schema } = req.body;
    const component = renderService.determineRenderComponent(schema);
    res.json(component);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
