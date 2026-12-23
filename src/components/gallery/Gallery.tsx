"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { Check, X } from "lucide-react";
import {
  type Locale,
  type Character,
  type Asset,
  copy,
  galleryRows,
  initialFilters,
  toggleAssets,
} from "./catalog";
import { useDownloads } from "./downloads";
import { TopBar } from "./TopBar";
import { GalleryFooter } from "./GalleryFooter";
import { GalleryToolbar } from "./GalleryToolbar";
import { CharacterRow } from "./CharacterRow";
import { ImageViewer } from "./ImageViewer";
import "./gallery.css";

function useBatchFade<T extends string | number>(content: T | null) {
  const ref = useRef<HTMLElement>(null);
  const [lastContent, setLastContent] = useState(content);
  const inert = content === null;
  if (!inert && content !== lastContent) setLastContent(content);

  useLayoutEffect(() => {
    if (!inert || !ref.current) return;
    // Preserve the last count or status until the fade ends, unless reopened.
    let exiting = true;
    const animations = ref.current.getAnimations();
    Promise.allSettled(animations.map((animation) => animation.finished)).then(
      () => {
        if (exiting) setLastContent(null);
      },
    );
    return () => {
      exiting = false;
    };
  }, [inert]);

  return { ref, inert, content: lastContent };
}

export function Gallery({
  characters,
  initialLanguage = "en",
}: {
  characters: Character[];
  initialLanguage?: Locale;
}) {
  const [lang, setLang] = useState(initialLanguage);
  const [filters, setFilters] = useState(initialFilters);
  const [selected, setSelected] = useState(new Set<string>());
  const [open, setOpen] = useState<{
    character: Character;
    index: number;
  } | null>(null);
  const [review, setReview] = useState(false);
  const downloads = useDownloads();
  const t = copy[lang];
  const kinds = [
    ...new Set(characters.flatMap((c) => c.images.map((image) => image.kind))),
  ];
  const versions = [...new Set(characters.map((c) => c.version))];
  const files = characters
    .flatMap((c) => c.images)
    .filter((img) => selected.has(img.id));
  const batch = useBatchFade(downloads.state ?? (files.length || null));
  function toggle(images: Asset[]) {
    const next = toggleAssets(selected, images);
    setSelected(next);
    if (!next.size) setReview(false);
  }
  const visible = galleryRows(
    characters,
    filters,
    review ? selected : undefined,
  );
  return (
    <div className="snapshot" lang={lang === "zh" ? "zh-CN" : "en"}>
      <TopBar lang={lang} onLanguage={setLang} />
      <main className="snap-shell snap-main">
        <h1>{review ? t.review : t.title}</h1>
        {review ? (
          <button className="snap-back" onClick={() => setReview(false)}>
            ← {t.back}
          </button>
        ) : (
          <GalleryToolbar
            lang={lang}
            filters={filters}
            onChange={setFilters}
            kinds={kinds}
            versions={versions}
          />
        )}
        <div className="snap-rows">
          {visible.map(({ character, indices }, i) => (
            <CharacterRow
              key={character.id}
              character={character}
              indices={indices}
              lang={lang}
              selected={selected}
              priority={i === 0}
              onToggle={toggle}
              onOpen={(index) => setOpen({ character, index })}
            />
          ))}
        </div>
        {!visible.length && (
          <div className="snap-empty" role="status">
            {t.empty}
            <button onClick={() => setFilters(initialFilters)}>
              {t.reset}
            </button>
          </div>
        )}
      </main>
      <GalleryFooter lang={lang} />
      {batch.content !== null && (
        <aside className="snap-batch" ref={batch.ref} inert={batch.inert}>
          {typeof batch.content === "string" ? (
            <>
              <span role="status">{t[batch.content]}</span>
              {batch.content === "failed" && (
                <button onClick={downloads.retry}>{t.retry}</button>
              )}
              {batch.content !== "progress" && (
                <button
                  className="snap-batch-close"
                  onClick={downloads.dismiss}
                  aria-label={t.close}
                >
                  <X size={18} />
                </button>
              )}
            </>
          ) : (
            <>
              <button
                className="snap-batch-count"
                onClick={() => {
                  setReview(!review);
                  window.scrollTo({ top: 0 });
                }}
                aria-pressed={review}
                title={review ? t.back : t.review}
              >
                <Check size={18} strokeWidth={2.5} aria-hidden="true" />
                {batch.content} {t.selected}
              </button>
              <button
                className="snap-batch-download"
                onClick={() => downloads.save(files)}
                aria-label={t.save}
              >
                {t.download}
              </button>
              <button
                className="snap-batch-close"
                onClick={() => {
                  setSelected(new Set());
                  setReview(false);
                }}
                aria-label={t.remove}
                title={t.remove}
              >
                <X size={18} />
              </button>
            </>
          )}
        </aside>
      )}
      {open && (
        <ImageViewer
          character={open.character}
          initialIndex={open.index}
          lang={lang}
          onClose={() => setOpen(null)}
        />
      )}
    </div>
  );
}
