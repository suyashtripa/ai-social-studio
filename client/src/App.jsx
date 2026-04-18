import { useState } from 'react'
import useStudioStore from './store.js'
import InputPanel from './components/InputPanel.jsx'
import Preview from './components/Preview.jsx'
import Editor from './components/Editor.jsx'
import './App.css'

function App() {
  const { slides, loading, generate } = useStudioStore()
  const [activeSlide, setActiveSlide] = useState(0)
  const [editing, setEditing] = useState(false)

  return (
    <div className="app">
      <header>
        <h1>🎨 Social Studio</h1>
        <p>Idea → Polished Creative</p>
      </header>
      
      <InputPanel onGenerate={generate} />
      
      {loading && <div className="loading">Generating magic...</div>}
      
      {slides.length > 0 && (
        <>
          <Preview 
            slides={slides} 
            activeSlide={activeSlide} 
            onSlideClick={(id) => {
              setActiveSlide(id)
              setEditing(true)
            }}
          />
          {editing && (
            <Editor 
              slide={slides[activeSlide]} 
              onClose={() => setEditing(false)}
              onUpdate={(updated) => useStudioStore.setState({slides: slides.map(s => s.id === updated.id ? updated : s)})}
            />
          )}
          <div className="controls">
            <button onClick={() => exportPNG(slides)}>Export PNGs</button>
            <button onClick={() => exportZIP(slides)}>Export ZIP</button>
          </div>
        </>
      )}
    </div>
  )

  function exportPNG(slides) {
    slides.forEach((slide, index) => {
      html2canvas(document.querySelector('.slide.active') || document.body).then(canvas => {
        const link = document.createElement('a')
        link.download = `slide-${index + 1}.png`
        link.href = canvas.toDataURL()
        link.click()
      })
    })
  }

  function exportZIP(slides) {
    // JSZip impl
    const zip = new JSZip()
    // Add canvases...
    zip.generateAsync({type: 'blob'}).then(content => {
      const link = document.createElement('a')
      link.download = 'creative.zip'
      link.href = URL.createObjectURL(content)
      link.click()
    })
  }
}

export default App

