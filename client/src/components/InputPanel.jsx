import useStudioStore from '../store.js'

export default function InputPanel({ onGenerate }) {
  const { idea, format, setIdea, setFormat, generate } = useStudioStore()

  return (
    <div className="input-panel">
      <textarea 
        placeholder="Type your idea: Carousel for parents about why kids forget what they learn — explain the forgetting curve — end with how spaced repetition fixes it"
        value={idea}
        onChange={(e) => setIdea(e.target.value)}
        rows={4}
      />
      <div className="format-select">
        <label>Format: </label>
        <select value={format} onChange={(e) => setFormat(e.target.value)}>
          <option value="post">Post (1:1)</option>
          <option value="story">Story (9:16)</option>
          <option value="carousel">Carousel</option>
        </select>
      </div>
      <button onClick={generate} className="generate-btn">
        ✨ Generate Creative
      </button>
    </div>
  )
}

