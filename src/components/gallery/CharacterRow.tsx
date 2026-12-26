import { ArrowLeft, Checkmark } from "@carbon/icons-react";
import Link from "next/link";
import { useId } from "react";
import {
  type Asset,
  type Character,
  type GallerySection,
  type Locale,
  copy,
} from "./catalog";
import { CharacterTile } from "./CharacterTile";
import { backToList, detailPath, listPath } from "./gallery-history";
import { useMasonry } from "./use-masonry";
import "./gallery.css";

export function CharacterRow({
  character,
  indices,
  lang,
  selected,
  onOpen,
  onToggle,
  priority = false,
  section = "characters",
  detail = false,
  onNavigate,
  onShowAll,
}: {
  character: Character;
  indices: number[];
  lang: Locale;
  selected: ReadonlySet<string>;
  onOpen: (index: number) => void;
  onToggle: (images: Asset[]) => void;
  priority?: boolean;
  section?: GallerySection;
  detail?: boolean;
  onNavigate?: () => void;
  onShowAll?: () => void;
}) {
  const heading = useId();
  const grid = useMasonry(detail, indices);
  const t = copy[lang];
  const name = character.name[lang];
  const { images } = character;
  const count = images.filter((image) => selected.has(image.id)).length;
  const all = count === images.length;
  const label = all ? t.unselect : t.all;

  return (
    <section
      className="snap-row"
      aria-labelledby={detail ? undefined : heading}
      aria-label={detail ? name : undefined}
      lang={lang === "zh" ? "zh-CN" : "en"}
    >
      <div className="snap-row-head">
        {detail ? (
          <>
            <Link
              className="snap-return"
              href={listPath(section)}
              onNavigate={(event) => backToList(section, event)}
            >
              <ArrowLeft size="1.15em" aria-hidden="true" />
              <span>{t.back}</span>
            </Link>
            {onShowAll ? (
              <button className="snap-show-all" onClick={onShowAll}>
                {t.showAll}
              </button>
            ) : (
              <span className="snap-image-count">
                {t.imageCount(images.length)}
              </span>
            )}
          </>
        ) : (
          <h2 id={heading}>
            <Link
              href={detailPath(section, character.id)}
              data-item={character.id}
              onNavigate={onNavigate}
            >
              {name}
            </Link>
          </h2>
        )}
        <button
          className="snap-select-all"
          role="checkbox"
          aria-checked={all || (count > 0 ? "mixed" : false)}
          aria-label={label + " · " + name + " (" + images.length + ")"}
          onClick={() => onToggle(images)}
        >
          <span className="snap-select-check" aria-hidden="true">
            {all && <Checkmark size={18} />}
          </span>
          <span
            className="snap-select-label"
            data-alternate={all ? t.all : t.unselect}
          >
            {label}
          </span>
        </button>
      </div>
      <div
        className={detail ? "snap-masonry" : "snap-strip"}
        data-item={character.id}
        ref={grid}
      >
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
