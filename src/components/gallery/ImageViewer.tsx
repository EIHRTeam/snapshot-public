import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  Add,
  ChevronLeft,
  ChevronRight,
  Close,
  Download,
  InProgress,
  NoImage,
  Subtract,
} from "@carbon/icons-react";
import { copy, type Character, type Locale } from "./catalog";
import { useDownloads } from "./downloads";
import "./gallery.css";
import "./viewer.css";

// Zoom steps are relative to the fitted image. The readout uses source pixels.
const fit = { zoom: 100, x: 0, y: 0 };
const limit = (n: number, max: number) => Math.max(-max, Math.min(n, max));

function changeZoom(view: typeof fit, amount: number, x = 0, y = 0) {
  const zoom = Math.max(50, Math.min(500, view.zoom + amount));
  if (zoom <= 100) return { ...fit, zoom };
  const ratio = zoom / view.zoom;
  return { zoom, x: x - (x - view.x) * ratio, y: y - (y - view.y) * ratio };
}

type Slide = {
  index: number;
  previous: number | null;
  status: "loading" | "ready" | "failed";
};

export function ImageViewer({
  character,
  initialIndex = 0,
  lang,
  onClose,
}: {
  character: Character;
  initialIndex?: number;
  lang: Locale;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLImageElement>(null);
  const [fitScale, setFitScale] = useState(0);
  const fade = useRef<Animation | null>(null);
  const drag = useRef<{ x: number; y: number; pointer: number } | null>(null);
  const [view, setView] = useState(fit);
  const [slide, setSlide] = useState<Slide>({
    index: initialIndex,
    previous: null,
    status: "loading",
  });
  const { index, previous, status } = slide;
  const { images } = character;
  const current = images[index];
  const downloads = useDownloads();
  const t = copy[lang];
  const label = character.name[lang] + " · " + t[current.kind];
  const busy = downloads.state === "progress";
  const canDownload = !busy && status === "ready";

  function fitToView() {
    drag.current = null;
    setView(fit);
  }

  function move(i: number) {
    const next = (i + images.length) % images.length;
    if (next === index && status !== "failed") return;
    // Keep the last loaded image visible if the next request is slow or skipped.
    const last = status === "ready" ? index : previous;
    setSlide({
      index: next,
      previous: last === next ? null : last,
      status: "loading",
    });
    setFitScale(0);
    fitToView();
    if (downloads.state === "failed") downloads.dismiss();
  }

  function close() {
    const animation = fade.current;
    const finish = () => {
      dialog.current?.close();
      onClose();
    };
    if (
      !animation ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      finish();
      return;
    }
    if (animation.playbackRate < 0) return;
    animation.onfinish = finish;
    animation.reverse();
  }

  useLayoutEffect(() => {
    const panel = dialog.current!;
    panel.showModal();
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      fade.current = panel.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 210,
        easing: "ease-in-out",
        fill: "both",
      });
    }
    return () => {
      fade.current?.cancel();
      fade.current = null;
      panel.close();
    };
  }, []);

  useEffect(() => {
    const img = photo.current;
    if (!img || status !== "ready") return;
    // The content box excludes the floating controls and ignores zoom transforms.
    const observer = new ResizeObserver(([{ contentRect }]) => {
      setFitScale(
        Math.min(
          contentRect.width / img.naturalWidth,
          contentRect.height / img.naturalHeight,
        ),
      );
    });
    observer.observe(img);
    return () => observer.disconnect();
  }, [index, status]);

  useEffect(() => {
    const area = stage.current!;
    function handleWheel(event: WheelEvent) {
      event.preventDefault();
      const rect = area.getBoundingClientRect();
      const x = event.clientX - rect.x - rect.width / 2;
      const img = photo.current;
      const centerY = img
        ? img.offsetTop + img.offsetHeight / 2
        : rect.height / 2;
      const y = event.clientY - rect.y - centerY;
      if (event.deltaY !== 0)
        setView((v) => changeZoom(v, event.deltaY < 0 ? 10 : -10, x, y));
    }
    area.addEventListener("wheel", handleWheel, { passive: false });
    return () => area.removeEventListener("wheel", handleWheel);
  }, []);

  useEffect(() => {
    dialog.current
      ?.querySelector<HTMLElement>('[aria-current="true"]')
      ?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [index]);

  return (
    <dialog
      className="snap-viewer"
      ref={dialog}
      aria-label={label}
      lang={lang === "zh" ? "zh-CN" : "en"}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onKeyDown={(e) => {
        if (e.altKey || e.ctrlKey || e.metaKey) return;
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          move(index + (e.key === "ArrowRight" ? 1 : -1));
        }
        if (e.key === "+" || e.key === "=") setView((v) => changeZoom(v, 25));
        if (e.key === "-") setView((v) => changeZoom(v, -25));
        if (e.key === "0") fitToView();
      }}
    >
      <div
        ref={stage}
        className="snap-stage"
        data-zoomed={view.zoom > 100}
        aria-busy={status === "loading"}
        onDoubleClick={() =>
          setView(view.zoom === 100 ? { ...fit, zoom: 200 } : fit)
        }
        onPointerDown={(e) => {
          if (view.zoom <= 100 || e.button !== 0) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = {
            x: e.clientX - view.x,
            y: e.clientY - view.y,
            pointer: e.pointerId,
          };
        }}
        onLostPointerCapture={() => {
          drag.current = null;
        }}
        onPointerMove={(e) => {
          if (!drag.current || drag.current.pointer !== e.pointerId) return;
          const bound = (view.zoom - 100) / 200;
          setView({
            ...view,
            x: limit(
              e.clientX - drag.current.x,
              e.currentTarget.clientWidth * bound,
            ),
            y: limit(
              e.clientY - drag.current.y,
              e.currentTarget.clientHeight * bound,
            ),
          });
        }}
      >
        {previous !== null && (
          <img
            key={"outgoing-" + images[previous].id}
            className="snap-previous"
            data-leaving={status === "ready"}
            alt=""
            aria-hidden="true"
            src={images[previous].url}
            onAnimationEnd={() => setSlide((s) => ({ ...s, previous: null }))}
          />
        )}
        {status === "failed" ? (
          <div className="snap-empty" role="alert">
            <NoImage size={24} aria-hidden="true" />
            {t.error}
            <button onClick={() => move(index)}>{t.retry}</button>
          </div>
        ) : (
          <img
            key={"active-" + current.id}
            ref={photo}
            className="snap-photo"
            data-ready={status === "ready"}
            src={current.url}
            alt={label}
            draggable={false}
            onError={() =>
              setSlide((s) => ({ ...s, previous: null, status: "failed" }))
            }
            onLoad={() => setSlide((s) => ({ ...s, status: "ready" }))}
            style={{
              transform: `translate(${view.x}px,${view.y}px) scale(${view.zoom / 100})`,
            }}
          />
        )}
        {status === "loading" && (
          <InProgress className="snap-loading" aria-hidden="true" size={24} />
        )}
      </div>

      <div className="snap-view-actions">
        <button
          className="snap-close"
          onClick={close}
          title={t.close}
          aria-label={t.close}
        >
          <Close size={32} />
        </button>
        <button
          className="snap-download"
          aria-disabled={!canDownload}
          title={t.download}
          aria-label={busy ? t.progress : t.download}
          onClick={() => {
            if (canDownload) downloads.save([current]);
          }}
        >
          {busy ? (
            <InProgress className="snap-spin" size={20} />
          ) : (
            <Download size={20} />
          )}
        </button>
      </div>
      {images.length > 1 && (
        <>
          <button
            className="snap-arrow prev"
            onClick={() => move(index - 1)}
            aria-label={t.previous}
            title={t.previous}
          >
            <ChevronLeft size={34} />
          </button>
          <button
            className="snap-arrow next"
            onClick={() => move(index + 1)}
            aria-label={t.next}
            title={t.next}
          >
            <ChevronRight size={34} />
          </button>
          <div className="snap-film">
            {images.map((img, i) => (
              <button
                key={img.id}
                className="snap-thumb"
                aria-current={index === i}
                onClick={() => move(i)}
                aria-label={t[img.kind] + " · " + (i + 1)}
                title={t[img.kind]}
              >
                <img alt="" src={img.url} draggable={false} loading="lazy" />
              </button>
            ))}
          </div>
        </>
      )}
      <div className="snap-zoom">
        <button
          disabled={view.zoom <= 50}
          aria-label={t.minus}
          title={t.minus}
          onClick={() => setView((v) => changeZoom(v, -25))}
        >
          <Subtract size={24} />
        </button>
        <button
          aria-label={t.fitToView}
          title={t.fitToView}
          onClick={fitToView}
        >
          {fitScale ? Math.max(1, Math.round(fitScale * view.zoom)) + "%" : "—"}
        </button>
        <button
          disabled={view.zoom >= 500}
          aria-label={t.plus}
          title={t.plus}
          onClick={() => setView((v) => changeZoom(v, 25))}
        >
          <Add size={24} />
        </button>
      </div>
      {downloads.state === "failed" && (
        <div className="snap-download-error" role="alert">
          {t.failed}
          <button onClick={downloads.retry}>{t.retry}</button>
        </div>
      )}
    </dialog>
  );
}
