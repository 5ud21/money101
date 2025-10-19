// Quiz questions database
const quizQuestions = [
    // Coin Identification Questions
    {
        id: 1,
        type: "coin-identification",
        question: "How much is this coin worth?",
        image: "http://localhost:5000/images/us_currencies/twenty_five_cents.jpeg",
        options: ["$0.10", "$0.25", "$0.50", "$1.00"],
        correctAnswer: "$0.25",
        explanation: "This is a US Quarter, which is worth 25 cents or $0.25!"
    },

    // Bill Identification Questions
    {
        id: 2,
        type: "bill-identification",
        question: "What is the value of this bill?",
        image: "http://localhost:5000/images/us_currencies/five_dollar.jpeg",
        options: ["$1", "$5", "$10", "$20"],
        correctAnswer: "$5",
        explanation: "This is a $5 US Dollar bill!"
    },

    {
        id: 3,
        type: "bill-identification",
        question: "How much is this banknote worth?",
        image: "http://localhost:5000/images/eu_currencies/ten_euro_note.jpeg",
        options: ["€5", "€10", "€20", "€50"],
        correctAnswer: "€10",
        explanation: "This is a 10 Euro banknote!"
    },

    // Shopping Problems
    {
        id: 4,
        type: "shopping-problem",
        question: "You want to buy a toy that costs $12. You have $20. How much money will you have left?",
        options: ["$6", "$8", "$10", "$12"],
        correctAnswer: "$8",
        explanation: "If you have $20 and spend $12, you'll have $20 - $12 = $8 left!"
    },
    {
        id: 5,
        type: "shopping-problem",
        question: "A book costs £8 and a pencil costs £2. How much do you need to buy both?",
        options: ["£6", "£8", "£10", "£12"],
        correctAnswer: "£10",
        explanation: "£8 + £2 = £10. You need £10 to buy both items!"
    },
    {
        id: 6,
        type: "shopping-problem",
        question: "You have €25. Can you buy a game that costs €30?",
        options: ["Yes", "No"],
        correctAnswer: "No",
        explanation: "No, you need €30 but only have €25. You're €5 short!"
    },
    {
        id: 7,
        type: "shopping-problem",
        question: "An ice cream costs $3. How many ice creams can you buy with $15?",
        options: ["3", "4", "5", "6"],
        correctAnswer: "5",
        explanation: "$15 ÷ $3 = 5 ice creams!"
    },
    // Total Calculation Problems
    {
        id: 8,
        type: "calculation",
        question: "You have 2 dimes ($0.10 each) and 3 nickels ($0.05 each). What's the total?",
        options: ["$0.25", "$0.30", "$0.35", "$0.40"],
        correctAnswer: "$0.35",
        explanation: "(2 × $0.10) + (3 × $0.05) = $0.20 + $0.15 = $0.35!"
    },

    // Currency Conversion Questions
    {
        id: 9,
        type: "conversion",
        question: "If $1 US Dollar equals ¥150 Japanese Yen, how many yen is $2?",
        options: ["¥150", "¥200", "¥250", "¥300"],
        correctAnswer: "¥300",
        explanation: "If $1 = ¥150, then $2 = ¥300!"
    },
    // Making Change
    {
        id: 10,
        type: "change-making",
        question: "You buy something for $7 and pay with a $10 bill. How much change should you get?",
        options: ["$2", "$3", "$4", "$5"],
        correctAnswer: "$3",
        explanation: "$10 - $7 = $3 in change!"
    },
    {
        id: 11,
        type: "change-making",
        question: "An item costs £4.50. You give £5. What's your change?",
        options: ["£0.25", "£0.50", "£0.75", "£1.00"],
        correctAnswer: "£0.50",
        explanation: "£5.00 - £4.50 = £0.50 change!"
    },

    // Multiple Items Shopping
    {
        id: 12,
        type: "shopping-problem",
        question: "A notebook costs €3 and a pen costs €1. You buy 2 notebooks and 1 pen. Total cost?",
        options: ["€5", "€6", "€7", "€8"],
        correctAnswer: "€7",
        explanation: "(2 × €3) + (1 × €1) = €6 + €1 = €7!"
    },
];

module.exports = quizQuestions;
