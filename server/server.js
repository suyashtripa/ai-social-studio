const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const OpenAI = require('openai');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Temp in-memory for now
let db = { brands: [], creatives: [] };

app.get('/', (req, res) => res.send('Social Studio Server Running!'));

app.post('/api/generate', async (req, res) => {
  try {
    const { idea, format = 'carousel', brandId } = req.body;
    
    // Mock parse for now - GPT later
    const slides = parseIdeaToSlides(idea, format);
    
    // Mock images - DALL-E later
    const slidesWithImages = slides.map(slide => ({
      ...slide,
      imageUrl: `/api/placeholder-image?prompt=${encodeURIComponent(slide.prompt)}`
    }));
    
    const creative = { idea, format, slides: slidesWithImages, brandId, createdAt: new Date() };
    db.creatives.push(creative); // Mongo later
    
    res.json({ creative });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

function parseIdeaToSlides(idea, format) {
  // Simple parser - improve with GPT
  const keywords = idea.toLowerCase().split(/[\s—–-]/);
  const isCarousel = format === 'carousel' || keywords.includes('carousel');
  const numSlides = isCarousel ? 4 : 1;
  
  return Array.from({length: numSlides}, (_, i) => ({
    id: i,
    copy: `Slide ${i+1}: Part of ${idea.substring(0,50)}...`,
    prompt: `Social media visual for ${idea}, slide ${i+1}`,
    aspect: format === 'story' ? '9:16' : '1:1'
  }));
}

app.listen(process.env.PORT || 5000, () => {
  console.log(`Server running on port ${process.env.PORT || 5000}`);
  // Connect Mongo later
  // mongoose.connect(process.env.MONGODB_URI);
});

