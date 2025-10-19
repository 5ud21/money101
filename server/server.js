const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files (currency images)
app.use('/images/us_currencies', express.static(path.join(__dirname, 'data', 'us_currencies')));
app.use('/images/jp_currencies', express.static(path.join(__dirname, 'data', 'jp_currencies')));
app.use('/images/gb_currencies', express.static(path.join(__dirname, 'data', 'gb_currencies')));
app.use('/images/ind_currencies', express.static(path.join(__dirname, 'data', 'ind_currencies')));
app.use('/images/eu_currencies', express.static(path.join(__dirname, 'data', 'eu_currencies')));

// Import routes
const currencyRoutes = require('./routes/currencyRoutes');
const converterRoutes = require('./routes/converterRoutes');
const quizRoutes = require('./routes/quizRoutes');
const shoppingRoutes = require('./routes/shoppingRoutes');

// Use routes
app.use('/api/currencies', currencyRoutes);
app.use('/api/converter', converterRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/shopping', shoppingRoutes);

// Basic route
app.get('/', (req, res) => {
    res.json({ message: 'Money101 API Server' });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
