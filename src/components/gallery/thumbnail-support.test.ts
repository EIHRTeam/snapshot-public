import { describe, expect, it } from "vitest";
import { supportsGalleryThumbnail } from "./thumbnail-support";

const chrome = (version: number) =>
  `Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${version}.0.0.0 Safari/537.36`;
const firefox = (version: number) =>
  `Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:${version}.0) Gecko/20100101 Firefox/${version}.0`;
const safari = (version: string) =>
  `Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/${version} Safari/605.1.15`;
const edge = (version: number) =>
  `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${version}.0.0.0 Safari/537.36 Edg/${version}.0.0.0`;
const ios = (version: string, browser = "Version/16.0") =>
  `Mozilla/5.0 (iPhone; CPU iPhone OS ${version.replace(".", "_")} like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) ${browser} Mobile/15E148 Safari/604.1`;

describe("gallery thumbnail support", () => {
  it.each([
    ["Chromium 85", chrome(85)],
    ["Firefox 93", firefox(93)],
    ["Safari 16.0", safari("16.0")],
    ["Edge 121", edge(121)],
  ])("supports static AVIF in %s", (_, userAgent) => {
    expect(supportsGalleryThumbnail(userAgent)).toBe(true);
  });

  it.each([
    ["Chromium 84", chrome(84)],
    ["Firefox 92", firefox(92)],
    ["Safari 15.6", safari("15.6")],
    ["Edge 120", edge(120)],
  ])("rejects static AVIF in %s", (_, userAgent) => {
    expect(supportsGalleryThumbnail(userAgent)).toBe(false);
  });

  it("requires Firefox 113 for animated AVIF", () => {
    expect(supportsGalleryThumbnail(firefox(112), true)).toBe(false);
    expect(supportsGalleryThumbnail(firefox(113), true)).toBe(true);
  });

  it("requires WebKit 16.4 for animated AVIF", () => {
    expect(supportsGalleryThumbnail(safari("16.3"), true)).toBe(false);
    expect(supportsGalleryThumbnail(safari("16.4"), true)).toBe(true);
  });

  it("supports animated AVIF from Chromium 85 and Edge 121", () => {
    expect(supportsGalleryThumbnail(chrome(85), true)).toBe(true);
    expect(supportsGalleryThumbnail(edge(121), true)).toBe(true);
  });

  it("recognizes headless Chromium", () => {
    expect(
      supportsGalleryThumbnail(
        "Mozilla/5.0 HeadlessChrome/121.0.0.0 Safari/537.36",
      ),
    ).toBe(true);
  });

  it("uses the WebKit version for every browser on iOS", () => {
    expect(supportsGalleryThumbnail(ios("16.0", "CriOS/120.0"))).toBe(true);
    expect(supportsGalleryThumbnail(ios("16.0", "FxiOS/120.0"), true)).toBe(
      false,
    );
    expect(supportsGalleryThumbnail(ios("16.4", "EdgiOS/120.0"), true)).toBe(
      true,
    );
  });

  it("fails closed for unknown user agents", () => {
    expect(supportsGalleryThumbnail("")).toBe(false);
    expect(supportsGalleryThumbnail("CustomBrowser/99.0")).toBe(false);
  });
});
