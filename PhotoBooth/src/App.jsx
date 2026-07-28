import { useState } from 'react'
import Header from './components/header.jsx'
import PhotoSelect from './components/photoSelect.jsx'
import Photostrip, { getStripStyle } from './components/photostrip.jsx'
import StripPicker from './components/stripPicker.jsx'
import './App.css'

const CAPTION = 'Paul & Sophia'

function App() {
  const [photos, setPhotos] = useState(() => Array(3).fill(null))
  const [styleId, setStyleId] = useState('classic')

  const handleSelect = (index, file) => {
    setPhotos((current) => {
      const next = [...current]
      next[index] = { name: file.name, size: file.size, url: URL.createObjectURL(file) }
      return next
    })
  }

  return (
    <div className="flex w-full max-w-6xl flex-col gap-8 px-8 py-10">
      <Header />

      <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:gap-20">
        <div className="flex max-w-md flex-col gap-8">
          <PhotoSelect photos={photos} onSelect={handleSelect} />
          <StripPicker
            photos={photos}
            caption={CAPTION}
            selectedId={styleId}
            onSelect={setStyleId}
          />
        </div>

        <div className="w-40 md:justify-self-end">
          <Photostrip
            photos={photos}
            style={getStripStyle(styleId)}
            caption={CAPTION}
          />
        </div>
      </div>
    </div>
  )
}

export default App
