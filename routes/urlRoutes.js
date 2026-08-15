const express = require('express');
const router = express.Router();
const { createShortUrl, redirectToOriginalUrl } = require('../controllers/urlController');

// POST /api/shorten to create a short URL
router.post('/shorten', createShortUrl);

// GET /:shortCode  to redirect to original URL
router.get('/:shortCode', redirectToOriginalUrl);

module.exports = router;