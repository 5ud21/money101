// Products data for shopping simulation
// Each product has prices in multiple currencies

const products = [
    {
        id: 1,
        name: "Toy Car",
        category: "Toys",
        image: "🚗",
        description: "A colorful racing car toy",
        prices: {
            USD: 15.99,
            EUR: 14.50,
            GBP: 12.99,
            INR: 1299,
            JPY: 2100
        }
    },
    {
        id: 2,
        name: "Story Book",
        category: "Books",
        image: "📚",
        description: "An exciting adventure story",
        prices: {
            USD: 9.99,
            EUR: 9.00,
            GBP: 7.99,
            INR: 799,
            JPY: 1300
        }
    },
    {
        id: 3,
        name: "Puzzle Game",
        category: "Toys",
        image: "🧩",
        description: "100-piece colorful puzzle",
        prices: {
            USD: 12.99,
            EUR: 11.50,
            GBP: 10.49,
            INR: 999,
            JPY: 1650
        }
    },
    {
        id: 4,
        name: "Coloring Set",
        category: "Art Supplies",
        image: "🎨",
        description: "24 vibrant colored pencils",
        prices: {
            USD: 8.99,
            EUR: 8.00,
            GBP: 6.99,
            INR: 699,
            JPY: 1150
        }
    },
    {
        id: 5,
        name: "Soccer Ball",
        category: "Sports",
        image: "⚽",
        description: "Professional size soccer ball",
        prices: {
            USD: 19.99,
            EUR: 18.00,
            GBP: 15.99,
            INR: 1599,
            JPY: 2600
        }
    },
    {
        id: 6,
        name: "Board Game",
        category: "Games",
        image: "🎲",
        description: "Family-friendly board game",
        prices: {
            USD: 24.99,
            EUR: 22.50,
            GBP: 19.99,
            INR: 1999,
            JPY: 3200
        }
    },
    {
        id: 7,
        name: "Building Blocks",
        category: "Toys",
        image: "🧱",
        description: "200-piece building block set",
        prices: {
            USD: 29.99,
            EUR: 27.00,
            GBP: 23.99,
            INR: 2499,
            JPY: 3900
        }
    },
    {
        id: 8,
        name: "Science Kit",
        category: "Educational",
        image: "🔬",
        description: "Fun science experiment kit",
        prices: {
            USD: 34.99,
            EUR: 31.50,
            GBP: 27.99,
            INR: 2899,
            JPY: 4500
        }
    },
    {
        id: 9,
        name: "Art Canvas",
        category: "Art Supplies",
        image: "🖼️",
        description: "Blank canvas with paint set",
        prices: {
            USD: 16.99,
            EUR: 15.00,
            GBP: 13.49,
            INR: 1399,
            JPY: 2200
        }
    },
    {
        id: 10,
        name: "Musical Keyboard",
        category: "Musical Instruments",
        image: "🎹",
        description: "Mini electronic keyboard",
        prices: {
            USD: 44.99,
            EUR: 40.00,
            GBP: 35.99,
            INR: 3699,
            JPY: 5800
        }
    },
    {
        id: 11,
        name: "Backpack",
        category: "Accessories",
        image: "🎒",
        description: "Colorful school backpack",
        prices: {
            USD: 22.99,
            EUR: 20.50,
            GBP: 17.99,
            INR: 1899,
            JPY: 2950
        }
    },
    {
        id: 12,
        name: "Jump Rope",
        category: "Sports",
        image: "🪢",
        description: "Adjustable fitness jump rope",
        prices: {
            USD: 6.99,
            EUR: 6.00,
            GBP: 5.49,
            INR: 549,
            JPY: 900
        }
    },
    {
        id: 13,
        name: "Card Game",
        category: "Games",
        image: "🃏",
        description: "Fun educational card game",
        prices: {
            USD: 11.99,
            EUR: 10.50,
            GBP: 9.49,
            INR: 949,
            JPY: 1550
        }
    },
    {
        id: 14,
        name: "Water Bottle",
        category: "Accessories",
        image: "🥤",
        description: "Insulated sports water bottle",
        prices: {
            USD: 13.99,
            EUR: 12.50,
            GBP: 10.99,
            INR: 1149,
            JPY: 1800
        }
    },
    {
        id: 15,
        name: "Robot Toy",
        category: "Toys",
        image: "🤖",
        description: "Interactive programmable robot",
        prices: {
            USD: 39.99,
            EUR: 36.00,
            GBP: 31.99,
            INR: 3299,
            JPY: 5150
        }
    }
];

// Budget options in different currencies
const budgetOptions = {
    USD: [50, 100, 150, 200],
    EUR: [45, 90, 135, 180],
    GBP: [40, 80, 120, 160],
    INR: [4000, 8000, 12000, 16000],
    JPY: [6500, 13000, 19500, 26000]
};

module.exports = {
    products,
    budgetOptions
};
