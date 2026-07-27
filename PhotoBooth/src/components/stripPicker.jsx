import { cn } from "@/lib/utils"
import Photostrip, { STRIP_STYLES } from "@/components/photostrip"

function StripPicker({ photos, caption, selectedId, onSelect }) {
  return (
    <div className="flex gap-3 overflow-x-auto py-1 scrollbar-none">
      {STRIP_STYLES.map((style) => {
        const selected = style.id === selectedId
        return (
          <button
            key={style.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onSelect(style.id)}
            className={cn(
              "flex shrink-0 flex-col items-center gap-1.5 rounded-lg p-1.5 transition-colors outline-none",
              "focus-visible:ring-3 focus-visible:ring-ring/50",
              selected ? "bg-muted" : "hover:bg-muted/50"
            )}
          >
            <div
              className={cn(
                "w-16 rounded-md ring-2 transition-colors",
                selected ? "ring-primary" : "ring-transparent"
              )}
            >
              <Photostrip photos={photos} style={style} caption={caption} compact />
            </div>
            <span
              className={cn(
                "text-xs",
                selected ? "font-medium text-foreground" : "text-muted-foreground"
              )}
            >
              {style.name}
            </span>
          </button>
        )
      })}
    </div>
  )
}

export default StripPicker
