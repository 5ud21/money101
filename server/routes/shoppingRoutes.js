const express = require('express');
const router = express.Router();
const { products, budgetOptions } = require('../data/productsData');

// GET /api/shopping/products - Get all products
router.get('/products', (req, res) => {
    try {
        res.json({
            success: true,
            products: products
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch products'
        });
    }
});

// GET /api/shopping/budgets - Get budget options for all currencies
router.get('/budgets', (req, res) => {
    try {
        res.json({
            success: true,
            budgetOptions: budgetOptions
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch budget options'
        });
    }
});

// POST /api/shopping/validate-purchase - Validate if purchase is within budget
router.post('/validate-purchase', (req, res) => {
    try {
        const { cart, currency, budget } = req.body;

        // Validate request body
        if (!cart || !Array.isArray(cart) || !currency || budget === undefined) {
            return res.status(400).json({
                success: false,
                message: 'Invalid request. Cart, currency, and budget are required.'
            });
        }

        // Calculate total cost
        let totalCost = 0;
        const itemDetails = [];

        for (const item of cart) {
            const product = products.find(p => p.id === item.productId);

            if (!product) {
                return res.status(404).json({
                    success: false,
                    message: `Product with ID ${item.productId} not found`
                });
            }

            if (!product.prices[currency]) {
                return res.status(400).json({
                    success: false,
                    message: `Price not available in ${currency} for ${product.name}`
                });
            }

            const itemPrice = product.prices[currency];
            const itemTotal = itemPrice * item.quantity;
            totalCost += itemTotal;

            itemDetails.push({
                productId: product.id,
                name: product.name,
                price: itemPrice,
                quantity: item.quantity,
                subtotal: itemTotal
            });
        }

        // Round to 2 decimal places
        totalCost = Math.round(totalCost * 100) / 100;
        const remaining = Math.round((budget - totalCost) * 100) / 100;

        // Check if within budget
        const canPurchase = totalCost <= budget;

        res.json({
            success: true,
            validation: {
                canPurchase: canPurchase,
                totalCost: totalCost,
                budget: budget,
                remaining: remaining,
                currency: currency,
                items: itemDetails,
                itemCount: cart.reduce((sum, item) => sum + item.quantity, 0)
            }
        });

    } catch (error) {
        console.error('Error validating purchase:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to validate purchase'
        });
    }
});

// GET /api/shopping/product/:id - Get single product details
router.get('/product/:id', (req, res) => {
    try {
        const productId = parseInt(req.params.id);
        const product = products.find(p => p.id === productId);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        res.json({
            success: true,
            product: product
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch product'
        });
    }
});

module.exports = router;
