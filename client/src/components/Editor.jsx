import React from 'react'

export default function Editor({ slide, onClose, onUpdate }) {
  const [localCopy, setLocalCopy] = React.useState(slide.copy)
  const [color, setColor] = React.useState('#60a5fa')

  const handleSave = () => {
    onUpdate({ ...slide, copy: localCopy })
    onClose()
  }

  const handleRegen = () => {
    // API call to regenerate image
    onUpdate({ ...slide, copy: localCopy, imageUrl: '/api/new-image?prompt=' + encodeURIComponent(slide.prompt) })
  }

  return (
    <div className="editor-overlay">
      <div className="editor-panel">
        <h3>Edit Slide {slide.id + 1}</h3>
        <textarea 
          value={localCopy} 
          onChange={(e) => setLocalCopy(e.target.value)}
          rows={3}
        />
        <label>Background Color:</label>
        <input type="color" value={color} onChange={(e) => setColor(e.target.value)} />
        <button onClick={handleRegen}>Regenerate Visual</button>
        <div className="editor-buttons">
          <button onClick={onClose}>Cancel</button>
          <button onClick={handleSave}>Save</button>
        </div>
      </div>
    </div>
  )
}

