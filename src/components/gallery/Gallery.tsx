"use client";
import { useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowLeft, Checkmark, Close } from "@carbon/icons-react";
import {
  type Locale,
  type GallerySection,
  type Character,
  type Asset,
  copy,
  galleryRows,
  initialFilters,
  toggleAssets,
} from "./catalog";
import { useLanguage } from "@/app/language";
import { useDownloads } from "./downloads";
import {
  markDetail,
  rememberList,
  restorePosition,
  savedList,
} from "./gallery-history";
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

type GalleryProps = {
  section?: GallerySection;
  initialLanguage?: Locale;
} & (
  | { characters: Character[]; detail?: never }
  | { detail: Character; characters?: never }
);

const subscribe = () => () => {};

export function Gallery(props: GalleryProps) {
  // A navigation mounts a new session. For a hard reload, hydrate the static
  // markup before applying the browser's saved entry.
  const [saved] = useState(() =>
    typeof window === "undefined" || props.detail
      ? undefined
      : savedList(props.section ?? "characters"),
  );
  const entry = useSyncExternalStore(
    subscribe,
    () => saved,
    () => undefined,
  );
  return (
    <GallerySession
      key={entry ? "restored" : "initial"}
      {...props}
      entry={entry}
    />
  );
}

function GallerySession({
  characters: items,
  detail,
  section = "characters",
  initialLanguage = "en",
  entry,
}: GalleryProps & { entry: ReturnType<typeof savedList> }) {
  const characters = detail ? [detail] : items;
  const rows = useRef<HTMLDivElement>(null);
  const [lang, setLang] = useLanguage(initialLanguage);
  const [filters, setFilters] = useState(entry?.filters ?? initialFilters);
  const [selected, setSelected] = useState(() => new Set(entry?.selected));
  const [open, setOpen] = useState<{
    character: Character;
    index: number;
  } | null>(null);
  const [review, setReview] = useState(entry?.review ?? false);
  const downloads = useDownloads();
  const t = copy[lang];
  const gallery = t.galleries[section];
  useLayoutEffect(() => {
    if (detail) {
      markDetail(section, detail.id);
      return;
    }
    if (!entry) return;
    // Restore scrolling after the saved rows have rendered.
    const frame = requestAnimationFrame(() => {
      if (rows.current) restorePosition(rows.current, entry);
    });
    return () => cancelAnimationFrame(frame);
  }, [section, detail, entry]);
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
      <TopBar section={section} lang={lang} onLanguage={setLang} />
      <main
        className={
          detail ? "snap-shell snap-main snap-detail" : "snap-shell snap-main"
        }
      >
        <h1>
          {detail ? detail.name[lang] : review ? t.review : gallery.title}
        </h1>
        {!detail &&
          (review ? (
            <button
              className="snap-back snap-return"
              onClick={() => setReview(false)}
            >
              <ArrowLeft size="1.15em" aria-hidden="true" />
              <span>{t.back}</span>
            </button>
          ) : (
            <GalleryToolbar
              lang={lang}
              section={section}
              filters={filters}
              onChange={setFilters}
              versions={[...new Set(characters.map((c) => c.version))]}
            />
          ))}
        <div className="snap-rows" ref={rows}>
          {visible.map(({ character, indices }, i) => (
            <CharacterRow
              key={character.id}
              character={character}
              section={section}
              detail={!!detail}
              onNavigate={() => {
                if (rows.current)
                  rememberList(
                    rows.current,
                    { section, filters, selected: [...selected], review },
                    character.id,
                  );
              }}
              onShowAll={detail && review ? () => setReview(false) : undefined}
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
            {gallery.empty}
            <button onClick={() => setFilters(initialFilters)}>
              {t.reset}
            </button>
          </div>
        )}
      </main>
      <GalleryFooter />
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
                  <Close size={20} />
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
                title={review ? (detail ? t.showAll : t.back) : t.review}
              >
                <Checkmark size={18} aria-hidden="true" />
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
                <Close size={20} />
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
