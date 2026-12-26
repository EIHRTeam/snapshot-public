import { Checkmark, NoImage } from "@carbon/icons-react";
import { useId, useState, useSyncExternalStore } from "react";
import { type Asset, type Locale, copy } from "./catalog";
import { supportsGalleryThumbnail } from "./thumbnail-support";
import "./gallery.css";

const subscribeToBrowserSupport = () => () => {};
const getServerThumbnailSupport = () => null;

export type CharacterTileThumbnailState =
  | "auto"
  | "checking"
  | "ready"
  | "unsupported"
  | "error";

export function CharacterTile({
  image,
  name,
  lang,
  checked,
  onOpen,
  onToggle,
  selecting = false,
  priority = false,
  thumbnailState = "auto",
}: {
  image: Asset;
  name: string;
  lang: Locale;
  checked: boolean;
  onOpen: () => void;
  onToggle: () => void;
  selecting?: boolean;
  priority?: boolean;
  thumbnailState?: CharacterTileThumbnailState;
}) {
  const [broken, setBroken] = useState("");
  const [loadedRatio, setLoadedRatio] = useState<number>();
  const ratio =
    image.width && image.height ? image.width / image.height : loadedRatio;
  const errorId = useId();
  const t = copy[lang];
  const description = name + " · " + t[image.kind];
  const selectionMode = selecting || checked;
  const thumbnailUrl = image.thumbnail?.url ?? image.url;
  const animated = image.thumbnail?.animated ?? false;
  const thumbnailSupported = useSyncExternalStore(
    subscribeToBrowserSupport,
    () => supportsGalleryThumbnail(navigator.userAgent, animated),
    getServerThumbnailSupport,
  );
  const detectedThumbnailState =
    thumbnailSupported === null
      ? "checking"
      : !thumbnailSupported
        ? "unsupported"
        : broken === thumbnailUrl
          ? "error"
          : "ready";
  const resolvedThumbnailState =
    thumbnailState === "auto" ? detectedThumbnailState : thumbnailState;

  return (
    <div className="snap-tile" data-wide={ratio > 1}>
      <button
        className="snap-open"
        style={
          ratio
            ? ({ "--image-ratio": ratio } as React.CSSProperties)
            : undefined
        }
        onClick={selectionMode ? onToggle : onOpen}
        aria-pressed={selectionMode ? checked : undefined}
        aria-label={(selectionMode ? t.select : t.more) + " · " + description}
        aria-describedby={
          resolvedThumbnailState === "unsupported" ? errorId : undefined
        }
        title={description}
      >
        {resolvedThumbnailState === "checking" ? (
          <span className="snap-thumbnail-pending" aria-hidden="true" />
        ) : resolvedThumbnailState === "unsupported" ? (
          <span className="snap-thumbnail-error" id={errorId}>
            <NoImage size={25} aria-hidden="true" />
            <span className="snap-thumbnail-error-title">
              {t.thumbnailUnsupported}
            </span>
            <span>{t.thumbnailUnsupportedHelp}</span>
          </span>
        ) : resolvedThumbnailState === "error" ? (
          <NoImage size={25} aria-label={t.error} />
        ) : (
          <img
            src={thumbnailUrl}
            alt=""
            width={image.width}
            height={image.height}
            onLoad={
              !ratio
                ? ({ currentTarget }) =>
                    setLoadedRatio(
                      currentTarget.naturalWidth / currentTarget.naturalHeight,
                    )
                : undefined
            }
            onError={() => setBroken(thumbnailUrl)}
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
        <Checkmark size={23} aria-hidden="true" />
      </button>
    </div>
  );
}
