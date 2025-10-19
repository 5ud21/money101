// In-memory storage for quiz results
let quizResults = [];
let resultIdCounter = 1;

// Add a new quiz result
const addResult = (resultData) => {
    const result = {
        id: resultIdCounter++,
        score: resultData.score,
        totalQuestions: resultData.totalQuestions,
        correctAnswers: resultData.correctAnswers,
        incorrectAnswers: resultData.incorrectAnswers,
        percentage: resultData.percentage,
        answers: resultData.answers, // Array of {questionId, isCorrect, userAnswer, correctAnswer}
        timestamp: new Date().toISOString(),
        dateFormatted: new Date().toLocaleString()
    };

    quizResults.push(result);
    return result;
};

// Get all results
const getAllResults = () => {
    return quizResults.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
};

// Get result by ID
const getResultById = (id) => {
    return quizResults.find(r => r.id === parseInt(id));
};

// Get statistics
const getStatistics = () => {
    if (quizResults.length === 0) {
        return {
            totalAttempts: 0,
            averageScore: 0,
            highestScore: 0,
            lowestScore: 0,
            totalCorrect: 0,
            totalIncorrect: 0
        };
    }

    const totalAttempts = quizResults.length;
    const scores = quizResults.map(r => r.score);
    const averageScore = (scores.reduce((a, b) => a + b, 0) / totalAttempts).toFixed(2);
    const highestScore = Math.max(...scores);
    const lowestScore = Math.min(...scores);
    const totalCorrect = quizResults.reduce((sum, r) => sum + r.correctAnswers, 0);
    const totalIncorrect = quizResults.reduce((sum, r) => sum + r.incorrectAnswers, 0);

    return {
        totalAttempts,
        averageScore: parseFloat(averageScore),
        highestScore,
        lowestScore,
        totalCorrect,
        totalIncorrect
    };
};

// Clear all results (for testing)
const clearAllResults = () => {
    quizResults = [];
    resultIdCounter = 1;
    return { message: 'All results cleared' };
};

module.exports = {
    addResult,
    getAllResults,
    getResultById,
    getStatistics,
    clearAllResults
};
