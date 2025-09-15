const mongoose = require('mongoose');

const timestampSchema = new mongoose.Schema({
  original: {
    type: String,
    required: true
  },
  unix: {
    type: Number,
    required: true
  },
  utc: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Timestamp', timestampSchema);