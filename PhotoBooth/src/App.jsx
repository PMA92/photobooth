import { useRef, useState } from 'react'
import { toPng } from 'html-to-image'
import { DownloadIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Header from './components/header.jsx'
import PhotoSelect from './components/photoSelect.jsx'
import Photostrip, { getStripStyle } from './components/photostrip.jsx'
import StripPicker from './components/stripPicker.jsx'
import './App.css'

const CAPTION = 'Paul & Sophia'

function App() {
  const [photos, setPhotos] = useState(() => Array(3).fill(null))
  const [styleId, setStyleId] = useState('classic')
  const stripRef = useRef(null)

  const handleSelect = (index, file) => {
    setPhotos((current) => {
      const next = [...current]
      next[index] = { name: file.name, size: file.size, url: URL.createObjectURL(file) }
      return next
    })
  }

  // Rasterizes the live strip element to a PNG and hands it to the browser as
  // a download. pixelRatio 3 so the file is print-sized, not screen-sized.
  const handleDownload = async () => {
    if (!stripRef.current) return
    const dataUrl = await toPng(stripRef.current, { pixelRatio: 3 })
    const link = document.createElement('a')
    link.download = 'photobooth-strip.png'
    link.href = dataUrl
    link.click()
  }

  return (
    <div className="flex w-full flex-col gap-24 px-8 py-10">
      <Header />

      <div className="grid max-w-7xl gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:gap-20">
        <div className="flex max-w-xl flex-col gap-8">
          <PhotoSelect photos={photos} onSelect={handleSelect} />
          <StripPicker
            photos={photos}
            caption={CAPTION}
            selectedId={styleId}
            onSelect={setStyleId}
          />
        </div>

        <div className="flex w-56 flex-col items-center gap-4 md:mt-4 md:justify-self-end">
          <Photostrip
            ref={stripRef}
            photos={photos}
            style={getStripStyle(styleId)}
            caption={CAPTION}
          />
          <Button onClick={handleDownload} disabled={photos.every((p) => !p)}>
            <DownloadIcon />
            Download
          </Button>
        </div>
      </div>
    </div>
  )
}

export default App
