const { nanoid } = require('nanoid');
const Url = require('../models/Url');

// Simple URL format checker
const isValidUrl = (string) => {
  try {
    new URL(string);
    return true;
  } catch (err) {
    return false;
  }
};

const createShortUrl = async (req, res) => {
  try {
    const { originalUrl } = req.body;

    if (!originalUrl) {
      return res.status(400).json({ error: 'originalUrl is required' });
    }

    if (!isValidUrl(originalUrl)) {
      return res.status(400).json({ error: 'originalUrl must be a valid URL (include http:// or https://)' });
    }

    // Check if this URL was already shortened before (avoid duplicates)
    const existingUrl = await Url.findOne({ originalUrl });
    if (existingUrl) {
      return res.status(200).json({
        originalUrl: existingUrl.originalUrl,
        shortCode: existingUrl.shortCode,
        shortUrl: `${req.protocol}://${req.get('host')}/${existingUrl.shortCode}`,
      });
    }

    const shortCode = nanoid(6);

    const newUrl = await Url.create({ originalUrl, shortCode });

    res.status(201).json({
      originalUrl: newUrl.originalUrl,
      shortCode: newUrl.shortCode,
      shortUrl: `${req.protocol}://${req.get('host')}/${newUrl.shortCode}`,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const redirectToOriginalUrl = async (req, res) => {
  try {
    const { shortCode } = req.params;

    const url = await Url.findOneAndUpdate(
      { shortCode },
      { $inc: { clicks: 1 } },
      { new: true }
    );

    if (!url) {
      return res.status(404).json({ error: 'Short URL not found' });
    }

    res.redirect(url.originalUrl);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { createShortUrl, redirectToOriginalUrl };