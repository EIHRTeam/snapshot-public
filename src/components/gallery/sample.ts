import type { Character, Kind } from "./catalog";

// Temporary local images shared by the gallery and Storybook.
const id = "chr_0003_endminf";
const files = [
  ["front", "000.png"],
  ["side", "090.png"],
  ["backView", "180.png"],
  ["sheet", "sheet.png"],
  ["showcase", "管理员（女）-模型展示图 (2).png"],
] as const satisfies ReadonlyArray<readonly [Kind, string]>;

export const endministrator: Character = {
  id,
  name: { en: "Endministrator (Female)", zh: "管理员（女）" },
  version: "1.0",
  images: files.map(([kind, filename]) => ({
    id: id + "-" + kind,
    kind,
    url: "/samples/" + id + "/" + encodeURIComponent(filename),
    filename,
  })),
};

export const characters = [endministrator];
