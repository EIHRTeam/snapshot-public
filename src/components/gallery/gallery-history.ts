import type { Filters, GallerySection } from "./catalog";

type ListState = {
  section: GallerySection;
  filters: Filters;
  selected: string[];
  review: boolean;
};

type ListEntry = ListState & {
  item: string;
  top: number;
  strips: [string, number][];
};

export function listPath(section: GallerySection) {
  return section === "characters" ? "/" : "/" + section;
}

export function detailPath(section: GallerySection, id: string) {
  return "/" + section + "/" + encodeURIComponent(id);
}

// Only a same-tab name link sets this. Direct visits must never go back to
// an unrelated site. The history entries themselves survive reloads.
let pendingDetail: string | undefined;

export function rememberList(
  rows: HTMLElement,
  state: ListState,
  item: string,
) {
  const entry: ListEntry = {
    ...state,
    item,
    top: window.scrollY,
    strips: Array.from(
      rows.querySelectorAll<HTMLElement>(".snap-strip"),
      (strip) => [strip.dataset.item!, strip.scrollLeft],
    ),
  };
  history.replaceState({ ...history.state, snapshotList: entry }, "");
  pendingDetail = detailPath(state.section, item);
}

export function markDetail(section: GallerySection, id: string) {
  if (pendingDetail === detailPath(section, id)) {
    history.replaceState({ ...history.state, snapshotFrom: section }, "");
    pendingDetail = undefined;
  }
}

export function backToList(
  section: GallerySection,
  event: { preventDefault(): void },
) {
  if (history.state?.snapshotFrom === section) {
    event.preventDefault();
    history.back();
  }
}

export function savedList(section: GallerySection) {
  const entry: ListEntry | undefined = history.state?.snapshotList;
  return entry?.section === section ? entry : undefined;
}

export function restorePosition(rows: HTMLElement, entry: ListEntry) {
  const offsets = new Map(entry.strips);
  for (const strip of rows.querySelectorAll<HTMLElement>(".snap-strip")) {
    strip.scrollLeft = offsets.get(strip.dataset.item!) ?? 0;
  }
  const link = rows.querySelector<HTMLAnchorElement>(
    'a[data-item="' + CSS.escape(entry.item) + '"]',
  );
  link?.focus({ preventScroll: true });
  window.scrollTo(0, entry.top);
}
