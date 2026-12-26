import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { TopBar } from "./TopBar";

describe("TopBar", () => {
  it("links the Snapshot brand to the site homepage", () => {
    const html = renderToStaticMarkup(
      <TopBar lang="en" onLanguage={() => {}} />,
    );
    const brandLinks = html.match(/<a[^>]*class="snap-brand"[^>]*>/g) ?? [];

    expect(brandLinks).toHaveLength(2);
    for (const link of brandLinks) {
      expect(link).toContain('href="/"');
      expect(link).not.toContain('target="_blank"');
    }
  });
});
