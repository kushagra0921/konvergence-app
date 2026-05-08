const express = require('express');
const router = express.Router();
const feedbackController = require('../controllers/feedbackController');
const authMiddleware = require('../middleware/authMiddleware');
const { feedbackLimiter } = require('../middleware/rateLimiter');

// Public route for anonymous submission
router.post('/:linkId', feedbackLimiter, feedbackController.submitFeedback);

// Protected routes for user dashboard
router.get('/', authMiddleware, feedbackController.getFeedback);
router.delete('/:id', authMiddleware, feedbackController.deleteFeedback);

module.exports = router;
