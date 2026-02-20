const express = require('express');
const router = express.Router();
const { getExperts, getExpertById, getCategories } = require('../controllers/expertController');

// Routes
router.get('/', getExperts);
router.get('/categories', getCategories);
router.get('/:id', getExpertById);

module.exports = router;
