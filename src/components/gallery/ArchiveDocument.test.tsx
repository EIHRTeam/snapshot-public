import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ArchiveDocument } from "./ArchiveDocument";
import { GalleryFooter } from "./GalleryFooter";

describe("Snapshot notices", () => {
  it.each(["en", "zh"] as const)(
    "keeps ShareAlike specific to the design in the %s notice",
    (lang) => {
      const html = renderToStaticMarkup(
        <ArchiveDocument section="copyright" initialLanguage={lang} />,
      );
      const sections = html.split("</main>")[0].split("</section>");
      const content = sections.find((s) => s.includes("CC BY-NC 3.0 CN"));
      const design = sections.find((s) => s.includes("CC BY-NC-SA 3.0 CN"));

      expect(content).toContain("/by-nc/3.0/cn/legalcode.zh-hans");
      expect(content).not.toMatch(/相同方式共享|ShareAlike|same license/);
      expect(design).toContain("/by-nc-sa/3.0/cn/legalcode.zh-hans");
      expect(design).toMatch(/相同方式共享|ShareAlike/);
      expect(sections.find((s) => s.includes("Apache"))).toContain(
        "snapshot-public/blob/main/LICENSE",
      );
    },
  );

  it.each(["en", "zh"] as const)(
    "keeps the About metadata in English for %s",
    (lang) => {
      const html = renderToStaticMarkup(
        <ArchiveDocument section="about" initialLanguage={lang} />,
      ).split("</main>")[0];

      expect(html).toContain(
        "A Endfield Industries Human Resource Team Project",
      );
      expect(html).toContain("Commit: ");
      expect(html).toContain("Build Time: ");
      expect(html).not.toContain("构建时间");
      expect(html).not.toContain("提交版本");
    },
  );

  it("keeps the Chinese About links to the contributors and notice", () => {
    const html = renderToStaticMarkup(
      <ArchiveDocument section="about" initialLanguage="zh" />,
    ).split("</main>")[0];
    expect(html).toContain("CC BY-NC 3.0 CN");
    expect(html).toContain("CC BY-NC-SA 3.0 CN");
    expect(html).toContain('href="https://github.com/ZengXiaoPi"');
    expect(html).toContain('href="https://space.bilibili.com/365982876"');
    expect(html).toContain('href="/copyright"');
  });

  it("keeps the footer badge separate from the two license notices", () => {
    const html = renderToStaticMarkup(<GalleryFooter />);
    const links = html.split("</a>");
    expect(links.find((link) => link.includes("interface design"))).toContain(
      "/by-nc-sa/3.0/cn/legalcode.zh-hans",
    );
    expect(links.find((link) => link.includes("site content"))).toContain(
      "/by-nc/3.0/cn/legalcode.zh-hans",
    );
    expect(html).toContain('</p><a class="snap-cc-mark"');
    expect(html).toContain('src="/cc-by-nc-sa.svg" alt="CC BY-NC-SA"');
  });
});
