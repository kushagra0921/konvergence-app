const Feedback = require('../models/Feedback');
const User = require('../models/User');

exports.submitFeedback = async (req, res) => {
  try {
    const { linkId } = req.params;
    let { message } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ message: 'Feedback message is required' });
    }

    message = message.trim();

    if (message === '') {
      return res.status(400).json({ message: 'Feedback message cannot be empty' });
    }

    if (message.length > 300) {
      return res.status(400).json({ message: 'Feedback message cannot exceed 300 characters' });
    }

    // Basic XSS mitigation - convert potentially dangerous characters
    const sanitizedMessage = message
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;');

    const user = await User.findOne({ linkId });
    if (!user) {
      return res.status(404).json({ message: 'User not found for the provided link' });
    }

    const newFeedback = new Feedback({
      message: sanitizedMessage,
      userId: user._id
    });

    await newFeedback.save();

    res.status(201).json({ message: 'Feedback submitted successfully' });
  } catch (error) {
    console.error('[SUBMIT FEEDBACK ERROR]:', error);
    res.status(500).json({ message: 'Something went wrong while submitting feedback. Please try again.' });
  }
};

exports.getFeedback = async (req, res) => {
  try {
    const userId = req.user.userId;
    const feedbacks = await Feedback.find({ userId }).sort({ createdAt: -1 });

    res.status(200).json(feedbacks);
  } catch (error) {
    console.error('[GET FEEDBACK ERROR]:', error);
    res.status(500).json({ message: 'Something went wrong fetching feedback. Please try again.' });
  }
};

exports.deleteFeedback = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    const feedback = await Feedback.findById(id);

    if (!feedback) {
      return res.status(404).json({ message: 'Feedback not found' });
    }

    // Ensure the user owns the feedback before deleting
    if (feedback.userId.toString() !== userId) {
      return res.status(403).json({ message: 'Not authorized to delete this feedback' });
    }

    await Feedback.findByIdAndDelete(id);

    res.status(200).json({ message: 'Feedback deleted successfully' });
  } catch (error) {
    console.error('[DELETE FEEDBACK ERROR]:', error);
    res.status(500).json({ message: 'Something went wrong deleting feedback. Please try again.' });
  }
};
