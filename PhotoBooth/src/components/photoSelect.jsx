import { useRef } from "react"
import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from "@/components/ui/attachment"
import { ImagePlusIcon } from "lucide-react"

function PhotoSlot({index, photo, onSelect}) {
  const inputRef = useRef(null)

  const takeFile = (fileList) => {
    const file = fileList?.[0]
    if (file && file.type.startsWith("image/")) {onSelect(index, file)}
  }
  return (
    <Attachment orientation="vertical" state={photo ? "done" : "idle"}
                className="w-full has-data-[slot=attachment-content]:w-full">
      <AttachmentMedia variant="image">
        {photo ? <img src={photo.url} alt={photo.name} />
               : <ImagePlusIcon className="text-muted-foreground" />}
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>{photo ? photo.name : `Photo ${index + 1}`}</AttachmentTitle>
        <AttachmentDescription>{photo ? "" : "Click or drop"}</AttachmentDescription>
      </AttachmentContent>

      <AttachmentTrigger onClick={() => inputRef.current?.click()} />

      <input ref={inputRef} type="file" accept="image/*" className="hidden"
             onChange={(e) => { takeFile(e.target.files); e.target.value = "" }} />
    </Attachment>)
}

function PhotoSelect({photos, onSelect}){
  return (
    <div className="grid max-w-lg grid-cols-3 gap-3">
      {photos.map((photo, index) => (
        <PhotoSlot key={index} index={index} photo={photo} onSelect={onSelect} />
      ))}
    </div>
  )
}

export default PhotoSelect