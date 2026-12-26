import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Gallery } from "./Gallery";
import { endministrator as item } from "./sample";

describe("list and detail pages", () => {
  it.each([
    ["characters", "/"],
    ["weapons", "/weapons"],
    ["threats", "/threats"],
  ] as const)("keeps navigation within %s", (section, list) => {
    const html = renderToStaticMarkup(
      <Gallery section={section} characters={[item]} />,
    );
    expect(html).toContain('href="/' + section + "/" + item.id + '"');
    expect(html).toContain('aria-label="All versions"');
    expect(html).not.toContain("All types");
    expect(html).toContain('type="search"');
    const detail = renderToStaticMarkup(
      <Gallery section={section} detail={item} initialLanguage="zh" />,
    )
      .split("<main")[1]
      .split("</main>")[0];
    expect(detail).toContain("<h1>管理员（女）</h1>");
    expect(detail).toContain('href="' + list + '"');
    expect(detail).toContain("5 张图片");
    expect(detail).not.toContain("snap-tools");
    expect(detail.match(/class="snap-tile"/g)).toHaveLength(5);
    expect(detail.match(/data-wide="true"/g)).toHaveLength(2);
    expect(detail.match(/aria-checked="false"/g)).toHaveLength(6);
    expect(detail).toContain('aria-label="查看大图 · 管理员（女） · 三视图"');
  });
});
