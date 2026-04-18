const mongoose = require('mongoose');

const BrandSchema = new mongoose.Schema({
  name: String,
  colors: [String],
  fonts: [String],
  tone: String,
  userId: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Brand', BrandSchema);

