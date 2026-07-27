import { useEffect, useRef, useState } from 'react'
import { toPng } from 'html-to-image'
import { DownloadIcon } from 'lucide-react'
import Header from './components/header.jsx'
import PhotoSelect from './components/photoSelect.jsx'
import Photostrip, { getStripStyle } from './components/photostrip.jsx'
import StripPicker from './components/stripPicker.jsx'
import { Button } from '@/components/ui/button'
import './App.css'

const SLOT_COUNT = 3

function App() {
  const [photos, setPhotos] = useState(() => Array(SLOT_COUNT).fill(null))
  const [styleId, setStyleId] = useState('classic')
  const [caption, setCaption] = useState('Paul & Sophia')
  const stripRef = useRef(null)

  // Release the object URLs we created when the page goes away.
  const photosRef = useRef(photos)
  photosRef.current = photos
  useEffect(() => {
    return () => {
      photosRef.current.forEach((photo) => photo && URL.revokeObjectURL(photo.url))
    }
  }, [])

  const replaceSlot = (index, photo) => {
    setPhotos((current) => {
      const previous = current[index]
      if (previous) URL.revokeObjectURL(previous.url)
      const next = [...current]
      next[index] = photo
      return next
    })
  }

  const handleSelect = (index, file) => {
    replaceSlot(index, {
      name: file.name,
      size: file.size,
      url: URL.createObjectURL(file),
    })
  }

  const handleRemove = (index) => replaceSlot(index, null)

  const handleDownload = async () => {
    if (!stripRef.current) return
    const dataUrl = await toPng(stripRef.current, { pixelRatio: 3 })
    const link = document.createElement('a')
    link.download = 'photobooth-strip.png'
    link.href = dataUrl
    link.click()
  }

  const style = getStripStyle(styleId)
  const filled = photos.filter(Boolean).length

  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-10">
      <Header />

      <div className="mt-8 grid gap-10 md:grid-cols-[1fr_auto]">
        <div className="flex flex-col gap-8">
          <section className="flex flex-col gap-3">
            <div className="flex items-baseline justify-between">
              <h2 className="text-sm font-medium">1 · Upload three photos</h2>
              <span className="text-xs text-muted-foreground">
                {filled} of {SLOT_COUNT}
              </span>
            </div>
            <PhotoSelect
              photos={photos}
              onSelect={handleSelect}
              onRemove={handleRemove}
            />
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-sm font-medium">2 · Pick a strip</h2>
            <StripPicker
              photos={photos}
              caption={caption}
              selectedId={styleId}
              onSelect={setStyleId}
            />
            <label className="flex flex-col gap-1.5 text-xs text-muted-foreground">
              Caption
              <input
                value={caption}
                onChange={(event) => setCaption(event.target.value)}
                maxLength={28}
                className="h-8 rounded-lg border border-input bg-background px-2.5 text-sm text-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              />
            </label>
          </section>
        </div>

        <section className="flex flex-col items-center gap-3">
          <div className="w-40">
            <Photostrip
              ref={stripRef}
              photos={photos}
              style={style}
              caption={caption}
            />
          </div>
          <Button onClick={handleDownload} disabled={filled === 0}>
            <DownloadIcon />
            Download
          </Button>
        </section>
      </div>
    </div>
  )
}

export default App
