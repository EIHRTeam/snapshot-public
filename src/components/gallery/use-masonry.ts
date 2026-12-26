import { useLayoutEffect, useRef } from "react";

const rowHeight = 2;

// Let Grid place tiles in source order. Each spans enough short rows to
// contain its natural height and the trailing gutter, including after resize.
export function useMasonry(enabled: boolean, indices: number[]) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const grid = ref.current;
    if (!enabled || !grid || typeof ResizeObserver === "undefined") return;
    const tiles = Array.from(grid.children) as HTMLElement[];
    const heights = tiles.map((tile) => tile.getBoundingClientRect().height);
    function span(tile: HTMLElement, height: number) {
      tile.style.gridRowEnd =
        "span " + Math.max(1, Math.ceil(height / rowHeight));
    }
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const height =
          entry.borderBoxSize?.[0]?.blockSize ??
          entry.target.getBoundingClientRect().height;
        span(entry.target as HTMLElement, height);
      }
    });
    tiles.forEach((tile, i) => {
      span(tile, heights[i]);
      observer.observe(tile, { box: "border-box" });
    });
    grid.style.gridAutoRows = rowHeight + "px";
    return () => observer.disconnect();
  }, [enabled, indices]);
  return ref;
}
