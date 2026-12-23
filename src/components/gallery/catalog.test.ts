import { describe, expect, it } from "vitest";
import {
  galleryRows,
  initialFilters,
  matchesName,
  toggleAssets,
} from "./catalog";
import { characters } from "./remote-sample";
import { endministrator } from "./sample";

describe("character selection", () => {
  it("keeps other characters when selecting or clearing a whole character", () => {
    const [a, b] = characters;
    const first = toggleAssets(new Set(), [a.images[0]]);
    const partial = toggleAssets(first, [b.images[1]]);
    const all = toggleAssets(partial, b.images);
    expect(all).toEqual(
      new Set([a.images[0].id, ...b.images.map((img) => img.id)]),
    );
    expect(toggleAssets(all, b.images)).toEqual(first);
    expect(partial.size).toBe(2);
  });

  it("searches both localized names regardless of case or spacing", () => {
    const chen = characters.find((c) => c.id === "chen-qianyu")!;
    expect(matchesName(chen, " CHENqian ")).toBe(true);
    expect(matchesName(chen, "千语")).toBe(true);
    expect(matchesName(chen, "Perlica")).toBe(false);
  });
});

describe("gallery rows", () => {
  it("selects all five local views even when only the sheet is visible", () => {
    const [row] = galleryRows([endministrator], {
      ...initialFilters,
      kind: "sheet",
      query: "管理员",
    });
    expect(row.indices).toEqual([3]);
    const selected = toggleAssets(new Set(), row.character.images);
    expect(selected.size).toBe(5);
    expect(toggleAssets(selected, row.character.images).size).toBe(0);
  });

  it("keeps the original viewer index for a filtered thumbnail", () => {
    const rows = galleryRows(characters, {
      ...initialFilters,
      kind: "artwork",
      query: "佩丽卡",
    });
    expect(rows).toEqual([{ character: characters[0], indices: [1] }]);
  });
  it("shows only selected images in review, independent of the active filters", () => {
    const [a, b] = characters;
    const selected = new Set([a.images[2].id, b.images[0].id, b.images[2].id]);
    expect(
      galleryRows(
        characters,
        { kind: "artwork", query: "no match", version: "9.9" },
        selected,
      ),
    ).toEqual([
      { character: a, indices: [2] },
      { character: b, indices: [0, 2] },
    ]);
  });
});
