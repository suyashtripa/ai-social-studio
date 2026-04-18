const mongoose = require('mongoose');

const slideSchema = new mongoose.Schema({
  id: Number,
  copy: String,
  imageUrl: String,
  prompt: String,
  aspect: String
});

const CreativeSchema = new mongoose.Schema({
  idea: String,
  format: String,
  slides: [slideSchema],
  brandId: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Creative', CreativeSchema);

