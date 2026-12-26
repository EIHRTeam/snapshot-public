import type { Character, GallerySection, Kind } from "./catalog";

// Temporary local images shared by the gallery and Storybook.
const id = "chr_0003_endminf";
const files = [
  ["front", "000.png", 1512, 3192],
  ["side", "090.png", 1512, 3192],
  ["backView", "180.png", 1512, 3192],
  ["sheet", "sheet.png", 5100, 3450],
  ["showcase", "管理员（女）-模型展示图 (2).png", 5120, 2160],
] as const satisfies ReadonlyArray<readonly [Kind, string, number, number]>;

export const endministrator: Character = {
  id,
  name: { en: "Endministrator (Female)", zh: "管理员（女）" },
  version: "1.0",
  images: files.map(([kind, filename, width, height]) => ({
    id: id + "-" + kind,
    kind,
    width,
    height,
    url: "/samples/" + id + "/" + encodeURIComponent(filename),
    filename,
  })),
};

export const characters = [endministrator];

// Lists and static detail pages must resolve the same items in each section.
export const galleries: Record<GallerySection, Character[]> = {
  characters,
  weapons: characters,
  threats: characters,
};
