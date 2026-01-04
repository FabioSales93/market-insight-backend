/**
 * Market-Insight Pro Backend
 * Proxy server to bypass CORS/403 blocks from Mercado Livre API
 */

const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
const PORT = process.env.PORT || 3001;

// Enable CORS for all origins (for development)
// In production, restrict to your extension ID
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// Health check endpoint
app.get('/', (req, res) => {
    res.json({
        status: 'ok',
        service: 'Market-Insight Pro API',
        version: '1.0.0',
        endpoints: ['/api/item/:id', '/api/product/:id', '/api/search']
    });
});

// Get item data by MLB ID
app.get('/api/item/:id', async (req, res) => {
    const itemId = req.params.id.toUpperCase();

    // Validate ID format
    if (!itemId.match(/^MLB\d+$/)) {
        return res.status(400).json({
            success: false,
            error: 'Invalid item ID format. Use MLB followed by numbers.'
        });
    }

    try {
        console.log(`[API] Fetching item: ${itemId}`);

        const response = await fetch(`https://api.mercadolibre.com/items/${itemId}`, {
            headers: {
                'User-Agent': 'MarketInsightPro/1.0',
                'Accept': 'application/json'
            }
        });

        if (!response.ok) {
            console.log(`[API] ML API returned ${response.status} for ${itemId}`);
            return res.status(response.status).json({
                success: false,
                error: `Mercado Livre API returned ${response.status}`,
                mlStatus: response.status
            });
        }

        const data = await response.json();

        // Extract relevant fields
        const result = {
            success: true,
            data: {
                id: data.id,
                title: data.title,
                price: data.price,
                currency_id: data.currency_id,
                available_quantity: data.available_quantity,
                sold_quantity: data.sold_quantity,
                condition: data.condition,
                permalink: data.permalink,
                thumbnail: data.thumbnail,
                date_created: data.date_created,
                start_time: data.start_time,
                last_updated: data.last_updated,
                catalog_product_id: data.catalog_product_id,
                seller_id: data.seller_id,
                category_id: data.category_id,
                official_store_id: data.official_store_id,
                listing_type_id: data.listing_type_id,
                shipping: data.shipping ? {
                    free_shipping: data.shipping.free_shipping,
                    logistic_type: data.shipping.logistic_type,
                    mode: data.shipping.mode
                } : null
            }
        };

        console.log(`[API] Success for ${itemId}. Date: ${data.date_created}`);
        res.json(result);

    } catch (error) {
        console.error(`[API] Error fetching ${itemId}:`, error.message);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Get catalog product data
app.get('/api/product/:id', async (req, res) => {
    const productId = req.params.id.toUpperCase();

    if (!productId.match(/^MLB\d+$/)) {
        return res.status(400).json({
            success: false,
            error: 'Invalid product ID format'
        });
    }

    try {
        console.log(`[API] Fetching product: ${productId}`);

        const response = await fetch(`https://api.mercadolibre.com/products/${productId}`, {
            headers: {
                'User-Agent': 'MarketInsightPro/1.0',
                'Accept': 'application/json'
            }
        });

        if (!response.ok) {
            return res.status(response.status).json({
                success: false,
                error: `Mercado Livre API returned ${response.status}`
            });
        }

        const data = await response.json();

        res.json({
            success: true,
            data: {
                id: data.id,
                name: data.name,
                date_created: data.date_created,
                status: data.status,
                domain_id: data.domain_id,
                main_features: data.main_features
            }
        });

    } catch (error) {
        console.error(`[API] Error:`, error.message);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Search items (for future features)
app.get('/api/search', async (req, res) => {
    const query = req.query.q;
    const limit = Math.min(parseInt(req.query.limit) || 10, 50);

    if (!query) {
        return res.status(400).json({
            success: false,
            error: 'Query parameter "q" is required'
        });
    }

    try {
        const url = `https://api.mercadolibre.com/sites/MLB/search?q=${encodeURIComponent(query)}&limit=${limit}`;
        console.log(`[API] Searching: ${query}`);

        const response = await fetch(url, {
            headers: {
                'User-Agent': 'MarketInsightPro/1.0',
                'Accept': 'application/json'
            }
        });

        if (!response.ok) {
            return res.status(response.status).json({
                success: false,
                error: `Search failed with status ${response.status}`
            });
        }

        const data = await response.json();

        res.json({
            success: true,
            total: data.paging.total,
            results: data.results.map(item => ({
                id: item.id,
                title: item.title,
                price: item.price,
                sold_quantity: item.sold_quantity,
                permalink: item.permalink,
                thumbnail: item.thumbnail,
                seller: item.seller ? item.seller.nickname : null
            }))
        });

    } catch (error) {
        console.error(`[API] Search error:`, error.message);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get seller info
app.get('/api/seller/:id', async (req, res) => {
    const sellerId = req.params.id;

    try {
        console.log(`[API] Fetching seller: ${sellerId}`);

        const response = await fetch(`https://api.mercadolibre.com/users/${sellerId}`, {
            headers: {
                'User-Agent': 'MarketInsightPro/1.0',
                'Accept': 'application/json'
            }
        });

        if (!response.ok) {
            return res.status(response.status).json({
                success: false,
                error: `Seller fetch failed`
            });
        }

        const data = await response.json();

        res.json({
            success: true,
            data: {
                id: data.id,
                nickname: data.nickname,
                registration_date: data.registration_date,
                seller_reputation: data.seller_reputation,
                status: data.status
            }
        });

    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════════════╗
║     Market-Insight Pro Backend                     ║
║     Running on http://localhost:${PORT}              ║
╠════════════════════════════════════════════════════╣
║  Endpoints:                                        ║
║  GET /api/item/:id     - Get item details          ║
║  GET /api/product/:id  - Get catalog product       ║
║  GET /api/search?q=    - Search items              ║
║  GET /api/seller/:id   - Get seller info           ║
╚════════════════════════════════════════════════════╝
  `);
});
