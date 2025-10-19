const express = require('express');
const router = express.Router();
const { exchangeRates, currencyInfo } = require('../data/exchangeRates');

// Get all available currencies
router.get('/currencies', (req, res) => {
    try {
        res.json(currencyInfo);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching currencies', error: error.message });
    }
});

// Convert currency
router.post('/convert', (req, res) => {
    try {
        const { amount, fromCurrency, toCurrency } = req.body;

        // Validation
        if (!amount || !fromCurrency || !toCurrency) {
            return res.status(400).json({
                message: 'Please provide amount, fromCurrency, and toCurrency'
            });
        }

        if (!exchangeRates[fromCurrency] || !exchangeRates[fromCurrency][toCurrency]) {
            return res.status(400).json({
                message: 'Invalid currency code provided'
            });
        }

        // Convert amount
        const rate = exchangeRates[fromCurrency][toCurrency];
        const convertedAmount = (parseFloat(amount) * rate).toFixed(2);

        res.json({
            originalAmount: parseFloat(amount),
            fromCurrency,
            toCurrency,
            exchangeRate: rate,
            convertedAmount: parseFloat(convertedAmount),
            fromCurrencyInfo: currencyInfo[fromCurrency],
            toCurrencyInfo: currencyInfo[toCurrency]
        });
    } catch (error) {
        res.status(500).json({ message: 'Error converting currency', error: error.message });
    }
});

// Get exchange rate between two currencies
router.get('/rate/:from/:to', (req, res) => {
    try {
        const { from, to } = req.params;

        if (!exchangeRates[from] || !exchangeRates[from][to]) {
            return res.status(400).json({ message: 'Invalid currency code provided' });
        }

        res.json({
            from,
            to,
            rate: exchangeRates[from][to],
            fromCurrencyInfo: currencyInfo[from],
            toCurrencyInfo: currencyInfo[to]
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching exchange rate', error: error.message });
    }
});

module.exports = router;
