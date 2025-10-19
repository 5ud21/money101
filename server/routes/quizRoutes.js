const express = require('express');
const router = express.Router();
const quizQuestions = require('../data/quizQuestions');
const resultsStorage = require('../data/quizResultsStorage');

// Get all quiz questions
router.get('/questions', (req, res) => {
    try {
        // Return questions without correct answers for security
        const questionsForClient = quizQuestions.map(q => ({
            id: q.id,
            type: q.type,
            question: q.question,
            image: q.image,
            options: q.options
        }));

        res.json(questionsForClient);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching questions', error: error.message });
    }
});

// Get a specific question by ID
router.get('/questions/:id', (req, res) => {
    try {
        const question = quizQuestions.find(q => q.id === parseInt(req.params.id));

        if (!question) {
            return res.status(404).json({ message: 'Question not found' });
        }

        // Return question without correct answer
        const questionForClient = {
            id: question.id,
            type: question.type,
            question: question.question,
            image: question.image,
            options: question.options
        };

        res.json(questionForClient);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching question', error: error.message });
    }
});

// Submit quiz answers and get results
router.post('/submit', (req, res) => {
    try {
        const { answers } = req.body; // answers: [{questionId, userAnswer}]

        if (!answers || !Array.isArray(answers)) {
            return res.status(400).json({ message: 'Invalid answers format' });
        }

        let correctCount = 0;
        let incorrectCount = 0;
        const detailedResults = [];

        // Check each answer
        answers.forEach(answer => {
            const question = quizQuestions.find(q => q.id === answer.questionId);

            if (question) {
                const isCorrect = answer.userAnswer === question.correctAnswer;

                if (isCorrect) {
                    correctCount++;
                } else {
                    incorrectCount++;
                }

                detailedResults.push({
                    questionId: question.id,
                    question: question.question,
                    userAnswer: answer.userAnswer,
                    correctAnswer: question.correctAnswer,
                    isCorrect,
                    explanation: question.explanation,
                    type: question.type
                });
            }
        });

        const totalQuestions = answers.length;
        const score = correctCount;
        const percentage = ((correctCount / totalQuestions) * 100).toFixed(2);

        // Prepare result data
        const resultData = {
            score,
            totalQuestions,
            correctAnswers: correctCount,
            incorrectAnswers: incorrectCount,
            percentage: parseFloat(percentage),
            answers: detailedResults
        };

        // Save result to storage
        const savedResult = resultsStorage.addResult(resultData);

        res.json({
            resultId: savedResult.id,
            score,
            totalQuestions,
            correctAnswers: correctCount,
            incorrectAnswers: incorrectCount,
            percentage: parseFloat(percentage),
            detailedResults,
            timestamp: savedResult.timestamp
        });
    } catch (error) {
        res.status(500).json({ message: 'Error submitting quiz', error: error.message });
    }
});

// Get all quiz results
router.get('/results', (req, res) => {
    try {
        const results = resultsStorage.getAllResults();
        res.json(results);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching results', error: error.message });
    }
});

// Get specific result by ID
router.get('/results/:id', (req, res) => {
    try {
        const result = resultsStorage.getResultById(req.params.id);

        if (!result) {
            return res.status(404).json({ message: 'Result not found' });
        }

        res.json(result);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching result', error: error.message });
    }
});

// Get quiz statistics
router.get('/statistics', (req, res) => {
    try {
        const stats = resultsStorage.getStatistics();
        res.json(stats);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching statistics', error: error.message });
    }
});

module.exports = router;
