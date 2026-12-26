import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ThirdPartyNotices } from "./ThirdPartyNotices";
import { getNoticeGroups, getThirdPartyNotices } from "./third-party-notices";

describe("Third Party Notice page", () => {
  const groups = getNoticeGroups();

  it.each([5, 6])(
    "shows only the first five of %i packages before expansion",
    (count) => {
      const data = getThirdPartyNotices();
      const packages = data.packages
        .filter((pkg) => pkg.licenseId === "mit")
        .slice(0, count);
      const groups = getNoticeGroups({ ...data, packages });
      const html = renderToStaticMarkup(<ThirdPartyNotices groups={groups} />);
      const [visible, hidden] = html.split(
        '<details class="snap-notice-more">',
      );
      expect(visible.match(/class="snap-notice-package"/g)).toHaveLength(5);
      if (count === 5) {
        expect(hidden).toBeUndefined();
      } else {
        expect(hidden).toContain("Expand (1)");
        expect(hidden.match(/class="snap-notice-package"/g)).toHaveLength(1);
      }
    },
  );

  it("links each license group to its text and each package to its source", () => {
    const html = renderToStaticMarkup(<ThirdPartyNotices groups={groups} />);
    expect(html).toContain("<h1>Third Party Notice</h1>");
    expect(html).toContain('href="/copyright"');
    expect(html).not.toContain("snap-notice-meta");
    expect(html).not.toMatch(/>(Direct|Transitive) · (Runtime|Development)/);
    for (const { id, label, packages, additional } of groups) {
      expect(html).toContain(`id="license-${id}"`);
      expect(html).toContain(`<h2 id="license-title-${id}">${label}</h2>`);
      expect(html).toContain(`href="/copyright/${id}"`);
      expect(html).toContain(`aria-label="Read License · ${label}"`);
      for (const { name, version } of [...packages, ...additional]) {
        expect(html).toContain(`aria-label="Source code · ${name} ${version}"`);
      }
    }
    expect(html.match(/<span>Read License<\/span><\/a>/g)).toHaveLength(
      groups.length,
    );
  });

  it("localizes the controls and keeps original notices in Chinese mode", () => {
    const html = renderToStaticMarkup(
      <ThirdPartyNotices groups={groups} initialLanguage="zh" />,
    );
    expect(html).toContain('lang="zh-CN"');
    expect(html).toContain("<h1>第三方软件声明</h1>");
    expect(html).toContain('aria-label="阅读许可证 · MIT"');
    expect(html).not.toMatch(/>(直接依赖|间接依赖) · (运行时|开发)/);
    expect(html).toContain("展开 (");
    expect(html).toContain("源代码 · react ");
    expect(html).toContain(
      "Copyright (c) Meta Platforms, Inc. and affiliates.",
    );
    expect(html).toContain("查看原文 · NOTICE.txt");
  });
});
