import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Button } from "./button";

describe("Button", () => {
  it("uses square corners and a black default treatment", () => {
    const markup = renderToStaticMarkup(<Button>Confirm</Button>);

    expect(markup).toContain('type="button"');
    expect(markup).toContain("rounded-none");
    expect(markup).toContain("font-button");
    expect(markup).toContain("bg-black");
    expect(markup).toContain("text-white");
    expect(markup).not.toMatch(/\brounded-(?!none\b)/);
  });

  it("keeps every supported size square", () => {
    for (const size of [
      "default",
      "xs",
      "sm",
      "lg",
      "icon",
      "icon-xs",
      "icon-sm",
      "icon-lg",
    ] as const) {
      const markup = renderToStaticMarkup(<Button size={size} />);

      expect(markup).toContain("rounded-none");
      expect(markup).not.toMatch(/\brounded-(?!none\b)/);
    }
  });

  it("preserves Base UI state-aware class names", () => {
    const markup = renderToStaticMarkup(
      <Button className={() => "caller-button"}>Confirm</Button>,
    );

    expect(markup).toContain("caller-button");
    expect(markup).toContain("bg-black");
  });
});
