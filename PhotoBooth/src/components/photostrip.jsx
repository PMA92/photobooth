import { cn } from "@/lib/utils"

// A strip design is just a set of class strings handed to the renderer below.
// Adding a new look means adding an object here — the picker maps over this
// array, so it shows up on its own.
export const STRIP_STYLES = [
  {
    id: "classic",
    name: "Classic",
    frame: "bg-neutral-950",
    empty: "bg-neutral-800",
    caption: "text-neutral-100 uppercase tracking-[0.2em]",
  },
  {
    id: "vintage",
    name: "Vintage",
    frame: "bg-[#f3e9da] ring-1 ring-inset ring-[#dccbb4]",
    empty: "bg-[#e2d5c0]",
    caption: "text-[#8a7355] uppercase tracking-[0.2em]",
  },
  {
    id: "sunset",
    name: "Sunset",
    frame: "bg-gradient-to-b from-rose-400 via-orange-300 to-amber-200",
    empty: "bg-white/30",
    caption: "text-white uppercase tracking-[0.2em] drop-shadow",
  },
]

export function getStripStyle(id) {
  return STRIP_STYLES.find((s) => s.id === id) ?? STRIP_STYLES[0]
}

function Photostrip({ photos, style, caption, compact = false }) {
  return (
    <div className={cn(
      "relative flex w-full flex-col",
      compact ? "gap-1.5 rounded-md p-2" : "gap-2 rounded-lg p-3",
      style.frame
    )}>
      {photos.map((photo, index) => (
        <div key={index} className={cn(
          "aspect-[4/3] w-full overflow-hidden rounded-sm",
          !photo && style.empty
        )}>
          {photo && <img src={photo.url} alt={`Photo ${index + 1}`}
                         className="size-full object-cover" />}
        </div>
      ))}

      <div className={cn("text-center font-medium",
                         compact ? "text-[7px] leading-tight" : "pt-1 text-[10px]",
                         style.caption)}>
        {caption}
      </div>
    </div>
  )
}

export default Photostrip
