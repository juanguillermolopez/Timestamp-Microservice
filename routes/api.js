const express = require('express');
const router = express.Router();
const Timestamp = require('../models/Timestamp');

// Helper function to validate date
function isValidDate(date) {
  return date instanceof Date && !isNaN(date);
}

// Helper function to format UTC date
function formatUTCDate(date) {
  return date.toUTCString();
}

// API routes
router.get('/api/:date?', async (req, res) => {
  try {
    let date;
    const inputDate = req.params.date;

    if (!inputDate) {
      // If no date provided, use current time
      date = new Date();
    } else if (/^\d+$/.test(inputDate)) {
      // If input is a Unix timestamp (number)
      date = new Date(parseInt(inputDate));
    } else {
      // If input is a date string
      date = new Date(inputDate);
    }

    // Validate date
    if (!isValidDate(date)) {
      return res.json({ error: "Invalid Date" });
    }

    // Create response object
    const timestamp = {
      unix: date.getTime(),
      utc: formatUTCDate(date)
    };

    // Save to database (optional)
    const newTimestamp = new Timestamp({
      original: inputDate || 'current',
      unix: timestamp.unix,
      utc: timestamp.utc
    });

    await newTimestamp.save();

    // Send response
    res.json(timestamp);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Get all timestamps (for testing)
router.get('/api/timestamps/all', async (req, res) => {
  try {
    const timestamps = await Timestamp.find().sort({ createdAt: -1 });
    res.json(timestamps);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

module.exports = router;