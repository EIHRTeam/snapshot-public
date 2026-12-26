import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { DocumentContent } from "./DocumentContent";
import { parseDocumentBody } from "./document-content";

describe("document content markup", () => {
  it("keeps plain text as a paragraph", () => {
    expect(parseDocumentBody("Plain text.")).toEqual([
      {
        type: "paragraph",
        content: [{ type: "text", text: "Plain text." }],
      },
    ]);
  });

  it("parses italics and unordered lists", () => {
    const markup = renderToStaticMarkup(
      createElement(DocumentContent, {
        body: "Lead <i>italic</i> tail.<ul><li>One</li><li>Two <i>italic</i></li></ul><p>After.</p>",
      }),
    );
    expect(markup).toBe(
      "<p>Lead <i>italic</i> tail.</p><ul><li>One</li><li>Two <i>italic</i></li></ul><p>&lt;p&gt;After.&lt;/p&gt;</p>",
    );
  });

  it("starts a new paragraph at line breaks", () => {
    const markup = renderToStaticMarkup(
      createElement(DocumentContent, {
        body: "First line.\nSecond line with <i>italic</i>.",
      }),
    );
    expect(markup).toBe(
      "<p>First line.</p><p>Second line with <i>italic</i>.</p>",
    );
  });

  it("parses multiple inline external links", () => {
    const body =
      'See <a href="https://example.com/one">one</a> or <a href="https://example.com/two"><i>two</i></a>.';
    expect(parseDocumentBody(body)).toEqual([
      {
        type: "paragraph",
        content: [
          { type: "text", text: "See " },
          {
            type: "link",
            href: "https://example.com/one",
            content: [{ type: "text", text: "one" }],
          },
          { type: "text", text: " or " },
          {
            type: "link",
            href: "https://example.com/two",
            content: [
              {
                type: "italic",
                content: [{ type: "text", text: "two" }],
              },
            ],
          },
          { type: "text", text: "." },
        ],
      },
    ]);
    const markup = renderToStaticMarkup(
      createElement(DocumentContent, { body }),
    );
    expect(markup.match(/<a href="/g)).toHaveLength(2);
    expect(markup).not.toContain("<svg");
    expect(markup).toContain(
      '<a href="https://example.com/two"><span><i>two</i></span></a>',
    );
  });

  it("renders links in list items without an arrow", () => {
    const markup = renderToStaticMarkup(
      createElement(DocumentContent, {
        body: '<ul><li><a href="https://example.com">贡献者</a> - 技术支持</li></ul>',
      }),
    );
    expect(markup).toBe(
      '<ul><li><a href="https://example.com"><span>贡献者</span></a> - 技术支持</li></ul>',
    );
  });

  it("leaves unsupported and malformed tags as text", () => {
    const markup = renderToStaticMarkup(
      createElement(DocumentContent, {
        body: '<strong>bold</strong> <a href="javascript:alert(1)">bad</a> <ul><li>broken</ul>',
      }),
    );
    expect(markup).toBe(
      "<p>&lt;strong&gt;bold&lt;/strong&gt; &lt;a href=&quot;javascript:alert(1)&quot;&gt;bad&lt;/a&gt; &lt;ul&gt;&lt;li&gt;broken&lt;/ul&gt;</p>",
    );
  });
});
