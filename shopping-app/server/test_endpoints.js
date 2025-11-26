const http = require('http');

const postRequest = (path, data) => {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: 'localhost',
            port: 3000,
            path: path,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': data.length
            }
        };

        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => resolve(JSON.parse(body)));
        });

        req.on('error', (e) => reject(e));
        req.write(data);
        req.end();
    });
};

const runTests = async () => {
    console.log("Running Backend Tests...");

    try {
        // Test 1: Infer Intent (Shopping)
        const intent1 = await postRequest('/infer-intent', JSON.stringify({ text: "buy headphones" }));
        console.log("Test 1 (Intent - Shopping):", intent1.intent === 'shopping' ? 'PASS' : 'FAIL', intent1);

        // Test 2: Infer Intent (Non-Shopping)
        const intent2 = await postRequest('/infer-intent', JSON.stringify({ text: "hello world" }));
        console.log("Test 2 (Intent - Non-Shopping):", intent2.intent === 'non_shopping' ? 'PASS' : 'FAIL', intent2);

        // Test 3: Query LLM (Product List)
        const llm1 = await postRequest('/query-llm', JSON.stringify({ text: "cheap headphones" }));
        console.log("Test 3 (LLM - List):", llm1.response_type === 'product_list' ? 'PASS' : 'FAIL', `Found ${llm1.products.length} products`);

        // Test 4: Query LLM (Single Product)
        const llm2 = await postRequest('/query-llm', JSON.stringify({ text: "buy sony xm5" }));
        console.log("Test 4 (LLM - Single):", llm2.response_type === 'single_product' ? 'PASS' : 'FAIL', llm2.products[0]?.name);

    } catch (error) {
        console.error("Test Failed:", error);
    }
};

runTests();
