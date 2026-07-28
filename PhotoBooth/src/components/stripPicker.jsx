import Photostrip, { STRIP_STYLES } from "@/components/photostrip"
import { cn } from "@/lib/utils"

function StripPicker({ photos, caption, selectedId, onSelect }) {
  return (
    <div className="flex gap-6 overflow-x-auto py-1">
      {STRIP_STYLES.map((style) => (
        <button key={style.id} type="button"
                aria-pressed={style.id === selectedId}
                onClick={() => onSelect(style.id)}
                className={cn(
                  "flex shrink-0 flex-col items-center gap-1.5 rounded-lg p-1.5 outline-none",
                  "focus-visible:ring-3 focus-visible:ring-ring/50",
                  style.id === selectedId ? "bg-muted" : "hover:bg-muted/50"
                )}>
          <div className={cn("w-24 rounded-md ring-2",
                             style.id === selectedId ? "ring-primary" : "ring-transparent")}>
            <Photostrip photos={photos} style={style} caption={caption} compact />
          </div>
          <span className={cn("text-xs",
                              style.id === selectedId
                                ? "font-medium text-foreground"
                                : "text-muted-foreground")}>
            {style.name}
          </span>
        </button>
      ))}
    </div>
  )
}

export default StripPicker
