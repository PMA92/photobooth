import { cn } from "@/lib/utils"

// Each design is just a set of classes the strip renders with, so adding a new
// look means adding an entry here — nothing else changes.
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
    id: "film",
    name: "Film",
    frame: "bg-neutral-900 px-5",
    empty: "bg-neutral-700",
    caption: "text-amber-200/80 uppercase tracking-[0.2em]",
    sprockets: true,
  },
  {
    id: "sunset",
    name: "Sunset",
    frame: "bg-gradient-to-b from-rose-400 via-orange-300 to-amber-200",
    empty: "bg-white/30",
    caption: "text-white uppercase tracking-[0.2em] drop-shadow",
  },
  {
    id: "bubblegum",
    name: "Bubblegum",
    frame: "bg-gradient-to-b from-fuchsia-400 to-sky-300",
    empty: "bg-white/30",
    caption: "text-white uppercase tracking-[0.2em] drop-shadow",
  },
]

export function getStripStyle(id) {
  return STRIP_STYLES.find((style) => style.id === id) ?? STRIP_STYLES[0]
}

function Photostrip({ photos, style, caption, compact = false, ref }) {
  return (
    <div
      ref={ref}
      className={cn(
        "relative flex w-full flex-col",
        compact ? "gap-1 rounded-md p-1.5" : "gap-2 rounded-lg p-3",
        style.frame,
        compact && style.sprockets && "px-2.5"
      )}
    >
      {style.sprockets && (
        <>
          <span className="pointer-events-none absolute inset-y-2 left-1 w-1.5 bg-[repeating-linear-gradient(to_bottom,#525252_0_6px,transparent_6px_14px)]" />
          <span className="pointer-events-none absolute inset-y-2 right-1 w-1.5 bg-[repeating-linear-gradient(to_bottom,#525252_0_6px,transparent_6px_14px)]" />
        </>
      )}

      {photos.map((photo, index) => (
        <div
          key={index}
          className={cn(
            "aspect-[4/3] w-full overflow-hidden",
            compact ? "rounded-xs" : "rounded-sm",
            !photo && style.empty
          )}
        >
          {photo && (
            <img
              src={photo.url}
              alt={`Photo ${index + 1}`}
              className="size-full object-cover"
            />
          )}
        </div>
      ))}

      <div
        className={cn(
          "text-center font-medium",
          compact ? "text-[5px] leading-tight" : "pt-1 pb-0.5 text-[10px]",
          style.caption
        )}
      >
        {caption}
      </div>
    </div>
  )
}

export default Photostrip
