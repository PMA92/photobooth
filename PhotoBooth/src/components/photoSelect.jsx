import { useRef } from "react"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from "@/components/ui/attachment"
import { ImagePlusIcon, XIcon } from "lucide-react"

function formatSize(bytes) {
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function PhotoSlot({ index, photo, onSelect, onRemove }) {
  const inputRef = useRef(null)

  const takeFile = (fileList) => {
    const file = fileList?.[0]
    if (file && file.type.startsWith("image/")) onSelect(index, file)
  }

  return (
    <Attachment
      orientation="vertical"
      state={photo ? "done" : "idle"}
      className="w-full has-data-[slot=attachment-content]:w-full"
    >
      <AttachmentMedia variant="image">
        {photo ? (
          <img src={photo.url} alt={photo.name} />
        ) : (
          <ImagePlusIcon className="text-muted-foreground" />
        )}
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>{photo ? photo.name : `Photo ${index + 1}`}</AttachmentTitle>
        <AttachmentDescription>
          {photo ? formatSize(photo.size) : "Click or drop"}
        </AttachmentDescription>
      </AttachmentContent>

      <AttachmentTrigger
        aria-label={photo ? `Replace photo ${index + 1}` : `Add photo ${index + 1}`}
        onClick={() => inputRef.current?.click()}
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault()
          takeFile(event.dataTransfer.files)
        }}
      />

      {photo && (
        <AttachmentActions>
          <AttachmentAction
            aria-label={`Remove photo ${index + 1}`}
            onClick={() => onRemove(index)}
          >
            <XIcon />
          </AttachmentAction>
        </AttachmentActions>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(event) => {
          takeFile(event.target.files)
          event.target.value = ""
        }}
      />
    </Attachment>
  )
}

function PhotoSelect({ photos, onSelect, onRemove }) {
  return (
    <div className="grid grid-cols-3 gap-3">
      {photos.map((photo, index) => (
        <PhotoSlot
          key={index}
          index={index}
          photo={photo}
          onSelect={onSelect}
          onRemove={onRemove}
        />
      ))}
    </div>
  )
}

export default PhotoSelect
