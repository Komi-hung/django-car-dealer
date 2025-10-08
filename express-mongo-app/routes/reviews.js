const express = require('express');
const router = express.Router();
const Review = require('../models/review');

// Add a review
router.post('/', async (req, res) => {
    const review = new Review(req.body);
    await review.save();
    res.json({ message: 'Review added', review });
});

module.exports = router;
