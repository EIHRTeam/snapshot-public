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
  it("keeps the five original indices when searching by name and version", () => {
    const [row] = galleryRows([endministrator], {
      version: "1.0",
      query: "管理员",
    });
    expect(row.indices).toEqual([0, 1, 2, 3, 4]);
    expect(row.character.images[row.indices[3]].kind).toBe("sheet");
    const selected = toggleAssets(new Set(), row.character.images);
    expect(selected.size).toBe(5);
    expect(toggleAssets(selected, row.character.images).size).toBe(0);
  });

  it("filters entire entries by version while retaining bilingual search", () => {
    const [a, b] = characters;
    const next = { ...b, version: "1.1" };
    const rows = galleryRows([a, next], { ...initialFilters, version: "1.1" });
    expect(rows).toEqual([{ character: next, indices: [0, 1, 2] }]);
    expect(
      galleryRows([a, next], { query: a.name.zh, version: "1.1" }),
    ).toEqual([]);
  });

  it("reviews the selected images at their original indices across filters", () => {
    const [a, b] = characters;
    const selected = new Set([a.images[2].id, b.images[0].id, b.images[2].id]);
    expect(
      galleryRows(characters, { query: "no match", version: "9.9" }, selected),
    ).toEqual([
      { character: a, indices: [2] },
      { character: b, indices: [0, 2] },
    ]);
  });
});
