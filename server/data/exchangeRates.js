// Exchange rates (base: 1 USD)
const exchangeRates = {
    USD: {
        USD: 1,
        EUR: 0.92,
        GBP: 0.79,
        JPY: 149.50,
        INR: 83.12
    },
    EUR: {
        USD: 1.09,
        EUR: 1,
        GBP: 0.86,
        JPY: 162.50,
        INR: 90.35
    },
    GBP: {
        USD: 1.27,
        EUR: 1.16,
        GBP: 1,
        JPY: 189.24,
        INR: 105.16
    },
    JPY: {
        USD: 0.0067,
        EUR: 0.0062,
        GBP: 0.0053,
        JPY: 1,
        INR: 0.56
    },
    INR: {
        USD: 0.012,
        EUR: 0.011,
        GBP: 0.0095,
        JPY: 1.80,
        INR: 1
    }
};

// Currency information
const currencyInfo = {
    USD: {
        name: "US Dollar",
        symbol: "$",
        flag: "🇺🇸",
        country: "United States"
    },
    EUR: {
        name: "Euro",
        symbol: "€",
        flag: "🇪🇺",
        country: "European Union"
    },
    GBP: {
        name: "British Pound",
        symbol: "£",
        flag: "🇬🇧",
        country: "United Kingdom"
    },
    JPY: {
        name: "Japanese Yen",
        symbol: "¥",
        flag: "🇯🇵",
        country: "Japan"
    },
    INR: {
        name: "Indian Rupee",
        symbol: "₹",
        flag: "🇮🇳",
        country: "India"
    }
};

module.exports = { exchangeRates, currencyInfo };
