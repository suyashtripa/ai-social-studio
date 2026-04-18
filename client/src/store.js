import { create } from 'zustand'
import axios from 'axios'

const useStudioStore = create((set, get) => ({
  idea: '',
  format: 'carousel',
  slides: [],
  loading: false,
  brand: null,

  setIdea: (idea) => set({ idea }),
  setFormat: (format) => set({ format }),
  
  generate: async () => {
    const { idea, format } = get()
    set({ loading: true })
    try {
      const res = await axios.post('/api/generate', { idea, format })
      set({ slides: res.data.creative.slides })
    } catch (error) {
      console.error('Generation failed:', error)
    }
    set({ loading: false })
  }
}))

export default useStudioStore

