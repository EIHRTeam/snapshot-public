import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { LicenseTextDocument } from "./LicenseTextDocument";
import { getLicenseText, getThirdPartyNotices } from "./third-party-notices";

describe("License text pages", () => {
  it("uses document typography with a title and a link back to each group", () => {
    for (const license of getThirdPartyNotices().licenses) {
      const html = renderToStaticMarkup(
        <LicenseTextDocument license={license} packageCount={1} />,
      );
      expect(html).toContain("snap-main snap-document");
      expect(html).toContain(`<h1>${license.spdx}</h1>`);
      expect(html).toContain(
        `href="/copyright/third-patry#license-${license.id}"`,
      );
      expect(html).toContain("View 1 package using this license");
      expect(html).not.toMatch(
        /<pre\b|SPDX identifier|Text source|snap-document-meta/,
      );
    }
  });

  it("shows a readable template with localized navigation in Chinese", () => {
    const html = renderToStaticMarkup(
      <LicenseTextDocument
        license={getLicenseText("mit")!}
        packageCount={2}
        initialLanguage="zh"
      />,
    );
    expect(html).toContain("<h1>MIT</h1>");
    expect(html).toContain("<h2>MIT License</h2>");
    expect(html).toContain(
      "<p>Copyright (c) &lt;year&gt; &lt;copyright holders&gt;</p>",
    );
    expect(html).toContain("<p>Permission is hereby granted");
    expect(html).toContain("查看使用该许可证的 2 个软件包");
    expect(html).not.toMatch(/SPDX 标识符|原文来源|Meta Platforms/);
  });
});
