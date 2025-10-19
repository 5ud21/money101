// Currency data for different countries
const currenciesData = [
    {
        id: 1,
        country: "United States",
        currency: "US Dollar",
        symbol: "$",
        code: "USD",
        flag: "🇺🇸",
        denominations: [
            {
                type: "coin",
                value: 0.01,
                name: "Penny",
                description: "1 cent coin",
                image: "http://localhost:5000/images/us_currencies/one_cent.jpeg"
            },
            {
                type: "coin",
                value: 0.05,
                name: "Nickel",
                description: "5 cents coin",
                image: "http://localhost:5000/images/us_currencies/five_cents.jpeg"
            },
            {
                type: "coin",
                value: 0.10,
                name: "Dime",
                description: "10 cents coin",
                image: "http://localhost:5000/images/us_currencies/ten_cents.jpeg"
            },
            {
                type: "coin",
                value: 0.25,
                name: "Quarter",
                description: "25 cents coin",
                image: "http://localhost:5000/images/us_currencies/twenty_five_cents.jpeg"
            },
            {
                type: "bill",
                value: 1,
                name: "One Dollar",
                description: "$1 bill",
                image: "http://localhost:5000/images/us_currencies/one_dollar.jpeg"
            },
            {
                type: "bill",
                value: 5,
                name: "Five Dollars",
                description: "$5 bill",
                image: "http://localhost:5000/images/us_currencies/five_dollar.jpeg"
            },
            {
                type: "bill",
                value: 10,
                name: "Ten Dollars",
                description: "$10 bill",
                image: "http://localhost:5000/images/us_currencies/ten_dollars.jpeg"
            },
            {
                type: "bill",
                value: 20,
                name: "Twenty Dollars",
                description: "$20 bill",
                image: "http://localhost:5000/images/us_currencies/twenty_dollars.jpeg"
            }
        ]
    },
    {
        id: 2,
        country: "European Union",
        currency: "Euro",
        symbol: "€",
        code: "EUR",
        flag: "🇪🇺",
        denominations: [
            {
                type: "coin",
                value: 0.01,
                name: "1 Cent",
                description: "1 euro cent coin",
                image: "http://localhost:5000/images/eu_currencies/one_euro_cent.jpeg"
            },
            {
                type: "coin",
                value: 0.05,
                name: "5 Cents",
                description: "5 euro cents coin",
                image: "http://localhost:5000/images/eu_currencies/five_euro_cent_coin.jpeg"
            },
            {
                type: "coin",
                value: 0.10,
                name: "10 Cents",
                description: "10 euro cents coin",
                image: "http://localhost:5000/images/eu_currencies/ten_euro_cent_coin.jpeg"
            },
            {
                type: "coin",
                value: 1,
                name: "1 Euro",
                description: "1 euro coin",
                image: "http://localhost:5000/images/eu_currencies/one_euro_coin.jpeg"
            },
            {
                type: "bill",
                value: 5,
                name: "5 Euro",
                description: "€5 banknote",
                image: "http://localhost:5000/images/eu_currencies/five_euro_note.jpeg"
            },
            {
                type: "bill",
                value: 10,
                name: "10 Euro",
                description: "€10 banknote",
                image: "http://localhost:5000/images/eu_currencies/ten_euro_note.jpeg"
            },
            {
                type: "bill",
                value: 20,
                name: "20 Euro",
                description: "€20 banknote",
                image: "http://localhost:5000/images/eu_currencies/twenty_euro_note.jpeg"
            }
        ]
    },
    {
        id: 3,
        country: "United Kingdom",
        currency: "British Pound",
        symbol: "£",
        code: "GBP",
        flag: "🇬🇧",
        denominations: [
            {
                type: "coin",
                value: 0.01,
                name: "1 Penny",
                description: "1 pence coin",
                image: "http://localhost:5000/images/gb_currencies/one_pence_coin.jpg"
            },
            {
                type: "coin",
                value: 0.05,
                name: "5 Pence",
                description: "5 pence coin",
                image: "http://localhost:5000/images/gb_currencies/five_pence_coin.jpeg"
            },
            {
                type: "coin",
                value: 0.10,
                name: "10 Pence",
                description: "10 pence coin",
                image: "http://localhost:5000/images/gb_currencies/ten_pence_coin.jpeg"
            },
            {
                type: "coin",
                value: 1,
                name: "1 Pound",
                description: "1 pound coin",
                image: "http://localhost:5000/images/gb_currencies/one_pound_coin.jpeg"
            },
            {
                type: "bill",
                value: 5,
                name: "5 Pounds",
                description: "£5 note",
                image: "http://localhost:5000/images/gb_currencies/five_pound_note.jpeg"
            },
            {
                type: "bill",
                value: 10,
                name: "10 Pounds",
                description: "£10 note",
                image: "http://localhost:5000/images/gb_currencies/ten_pound_note.jpeg"
            },
            {
                type: "bill",
                value: 20,
                name: "20 Pounds",
                description: "£20 note",
                image: "http://localhost:5000/images/gb_currencies/twenty_pound_note.jpeg"
            }
        ]
    },
    {
        id: 4,
        country: "Japan",
        currency: "Japanese Yen",
        symbol: "¥",
        code: "JPY",
        flag: "🇯🇵",
        denominations: [
            {
                type: "coin",
                value: 1,
                name: "1 Yen",
                description: "1 yen coin",
                image: "http://localhost:5000/images/jp_currencies/one_yen.jpeg"
            },
            {
                type: "coin",
                value: 5,
                name: "5 Yen",
                description: "5 yen coin",
                image: "http://localhost:5000/images/jp_currencies/five_yen.jpeg"
            },
            {
                type: "coin",
                value: 10,
                name: "10 Yen",
                description: "10 yen coin",
                image: "http://localhost:5000/images/jp_currencies/ten_yen.jpeg"
            },
            {
                type: "coin",
                value: 100,
                name: "100 Yen",
                description: "100 yen coin",
                image: "http://localhost:5000/images/jp_currencies/100_yen.jpeg"
            },
            {
                type: "bill",
                value: 1000,
                name: "1000 Yen",
                description: "¥1000 note",
                image: "http://localhost:5000/images/jp_currencies/thousand_yen.jpeg"
            },
            {
                type: "bill",
                value: 5000,
                name: "5000 Yen",
                description: "¥5000 note",
                image: "http://localhost:5000/images/jp_currencies/five_thousand_yen.jpeg"
            },
            {
                type: "bill",
                value: 10000,
                name: "10000 Yen",
                description: "¥10000 note",
                image: "http://localhost:5000/images/jp_currencies/ten_thousand_yen.jpeg"
            }
        ]
    },
    {
        id: 5,
        country: "India",
        currency: "Indian Rupee",
        symbol: "₹",
        code: "INR",
        flag: "🇮🇳",
        denominations: [
            {
                type: "coin",
                value: 1,
                name: "1 Rupee",
                description: "1 rupee coin",
                image: "http://localhost:5000/images/ind_currencies/one_rupee.jpeg"
            },
            {
                type: "coin",
                value: 2,
                name: "2 Rupees",
                description: "2 rupees coin",
                image: "http://localhost:5000/images/ind_currencies/two_rupee.jpeg"
            },
            {
                type: "coin",
                value: 5,
                name: "5 Rupees",
                description: "5 rupees coin",
                image: "http://localhost:5000/images/ind_currencies/five_rupee.jpeg"
            },
            {
                type: "coin",
                value: 10,
                name: "10 Rupees",
                description: "10 rupees coin",
                image: "http://localhost:5000/images/ind_currencies/ten_rupee.jpeg"
            },
            {
                type: "bill",
                value: 10,
                name: "10 Rupees",
                description: "₹10 note",
                image: "http://localhost:5000/images/ind_currencies/ten_rupee_bill.jpeg"
            },
            {
                type: "bill",
                value: 20,
                name: "20 Rupees",
                description: "₹20 note",
                image: "http://localhost:5000/images/ind_currencies/twenty_rupee_bill.jpeg"
            },
            {
                type: "bill",
                value: 50,
                name: "50 Rupees",
                description: "₹50 note",
                image: "http://localhost:5000/images/ind_currencies/fifty_rupee_note.jpeg"
            },
            {
                type: "bill",
                value: 100,
                name: "100 Rupees",
                description: "₹100 note",
                image: "http://localhost:5000/images/ind_currencies/hundred_rupee_note.jpeg"
            },
            {
                type: "bill",
                value: 500,
                name: "500 Rupees",
                description: "₹500 note",
                image: "http://localhost:5000/images/ind_currencies/five_hundred_rupee.jpeg"
            }
        ]
    }
];

module.exports = currenciesData;
