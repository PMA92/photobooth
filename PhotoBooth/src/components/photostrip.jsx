import { cn } from "@/lib/utils"
import heartsFrame from "@/assets/strips/flower.jpg"
import sharks from "@/assets/strips/sharks.jpg"


// A strip design is just a set of class strings handed to the renderer below.
// Adding a new look means adding an object here — the picker maps over this
// array, so it shows up on its own.
//
// `backdrop` is an optional image that fills the frame behind the photos.
// Design yours at roughly a 2:5 ratio (e.g. 800x2000) and drop it in
// src/assets/strips/, then import it at the top of this file.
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
    backdrop: sharks,
    inset: "px-[9%] py-[7%]",
    empty: "bg-white/30",
    caption: "text-white uppercase tracking-[0.2em] drop-shadow",
  },
  {
    id: "hearts",
    name: "Hearts",
    backdrop: heartsFrame,
    inset: "px-[9%] py-[7%]", 
    empty: "bg-white/40",
    caption: "text-[#000000] uppercase tracking-[0.2em]",
  },
]

export function getStripStyle(id) {
  return STRIP_STYLES.find((s) => s.id === id) ?? STRIP_STYLES[0]
}

function Photostrip({ photos, style, caption, compact = false, ref }) {
  return (
    <div
      ref={ref}
      className={cn(
        "relative flex w-full flex-col bg-cover bg-center",
        compact ? "gap-1.5 rounded-md p-2" : "gap-2 rounded-lg p-3",
        style.inset,          // per-design padding, overrides the p-2/p-3 above
        style.frame
      )}
      style={style.backdrop ? { backgroundImage: `url(${style.backdrop})` } : undefined}
    >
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

      {style.overlay && (
        <img src={style.overlay} alt=""
             className="pointer-events-none absolute inset-0 size-full object-fill" />
      )}
    </div>
  )
}

export default Photostrip
