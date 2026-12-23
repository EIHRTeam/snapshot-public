import { Check, ImageOff } from "lucide-react";
import { useState } from "react";
import { type Asset, type Locale, copy } from "./catalog";
import "./gallery.css";

export function CharacterTile({
  image,
  name,
  lang,
  checked,
  onOpen,
  onToggle,
  selecting = false,
  priority = false,
}: {
  image: Asset;
  name: string;
  lang: Locale;
  checked: boolean;
  onOpen: () => void;
  onToggle: () => void;
  selecting?: boolean;
  priority?: boolean;
}) {
  const [broken, setBroken] = useState("");
  const t = copy[lang];
  const description = name + " · " + t[image.kind];
  const selectionMode = selecting || checked;
  return (
    <div className="snap-tile">
      <button
        className="snap-open"
        onClick={selectionMode ? onToggle : onOpen}
        aria-pressed={selectionMode ? checked : undefined}
        aria-label={(selectionMode ? t.select : t.more) + " · " + description}
        title={description}
      >
        {broken === image.url ? (
          <ImageOff size={25} aria-label={t.error} />
        ) : (
          <img
            src={image.url}
            alt=""
            onError={() => setBroken(image.url)}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
          />
        )}
      </button>
      <button
        role="checkbox"
        aria-checked={checked}
        aria-label={t.select + " · " + description}
        className="snap-mark"
        data-visible={selectionMode}
        onClick={onToggle}
      >
        <Check size={23} strokeWidth={2.5} aria-hidden="true" />
      </button>
    </div>
  );
}
