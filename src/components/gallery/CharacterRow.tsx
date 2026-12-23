import { Check } from "lucide-react";
import { useId } from "react";
import { type Asset, type Character, type Locale, copy } from "./catalog";
import { CharacterTile } from "./CharacterTile";
import "./gallery.css";

export function CharacterRow({
  character,
  indices,
  lang,
  selected,
  onOpen,
  onToggle,
  priority = false,
}: {
  character: Character;
  indices: number[];
  lang: Locale;
  selected: ReadonlySet<string>;
  onOpen: (index: number) => void;
  onToggle: (images: Asset[]) => void;
  priority?: boolean;
}) {
  const heading = useId();
  const t = copy[lang];
  const name = character.name[lang];
  const { images } = character;
  const count = images.filter((image) => selected.has(image.id)).length;
  const all = count === images.length;
  const label = all ? t.unselect : t.all;

  return (
    <section
      className="snap-row"
      aria-labelledby={heading}
      lang={lang === "zh" ? "zh-CN" : "en"}
    >
      <div className="snap-row-head">
        <h2 id={heading}>{name}</h2>
        <button
          className="snap-select-all"
          role="checkbox"
          aria-checked={all || (count > 0 ? "mixed" : false)}
          aria-label={label + " · " + name + " (" + images.length + ")"}
          onClick={() => onToggle(images)}
        >
          <span aria-hidden="true">
            {all && <Check size={18} strokeWidth={2.5} />}
          </span>
          {label}
        </button>
      </div>
      <div className="snap-strip">
        {indices.map((index, position) => {
          const image = images[index];
          return (
            <CharacterTile
              key={image.id}
              image={image}
              name={name}
              lang={lang}
              checked={selected.has(image.id)}
              selecting={selected.size > 0}
              priority={priority && position < 4}
              onToggle={() => onToggle([image])}
              onOpen={() => onOpen(index)}
            />
          );
        })}
      </div>
    </section>
  );
}
