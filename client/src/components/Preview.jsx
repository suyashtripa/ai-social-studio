export default function Preview({ slides, activeSlide, onSlideClick }) {
  return (
    <div className="preview">
      <h2>Preview</h2>
      <div className="carousel">
        {slides.map((slide, index) => (
          <div 
            key={slide.id}
            className={`slide ${index === activeSlide ? 'active' : ''}`}
            style={{ 
              aspectRatio: slide.aspect === '9:16' ? '9/16' : '1/1',
              background: `linear-gradient(135deg, ${getMoodColor(slide.prompt)} 0%, #667eea 100%)`
            }}
            onClick={() => onSlideClick(index)}
          >
            <div className="slide-content">
              <p>{slide.copy}</p>
              <div className="image-placeholder">
                {slide.imageUrl ? '🖼️ Image' : 'Generating...'}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="dots">
        {slides.map((_, index) => (
          <span 
            key={index}
            className={index === activeSlide ? 'dot active' : 'dot'}
            onClick={() => onSlideClick(index)}
          />
        ))}
      </div>
    </div>
  )
}

function getMoodColor(prompt) {
  if (prompt.toLowerCase().includes('forget')) return '#60a5fa'
  if (prompt.toLowerCase().includes('learn')) return '#10b981'
  return '#f59e0b'
}

