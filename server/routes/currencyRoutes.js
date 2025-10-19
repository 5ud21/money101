const express = require('express');
const router = express.Router();
const currenciesData = require('../data/currenciesData');

// Get all currencies
router.get('/', (req, res) => {
    try {
        res.json(currenciesData);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching currencies', error: error.message });
    }
});

// Get a specific currency by ID
router.get('/:id', (req, res) => {
    try {
        const currency = currenciesData.find(c => c.id === parseInt(req.params.id));
        if (!currency) {
            return res.status(404).json({ message: 'Currency not found' });
        }
        res.json(currency);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching currency', error: error.message });
    }
});

module.exports = router;
