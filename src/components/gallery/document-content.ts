export type DocumentInline =
  | { type: "text"; text: string }
  | { type: "italic"; content: DocumentInline[] }
  | { type: "link"; href: string; content: DocumentInline[] };

export type DocumentBlock =
  | { type: "paragraph"; content: DocumentInline[] }
  | { type: "list"; items: DocumentInline[][] };

const listPattern = /<ul>([\s\S]*?)<\/ul>/g;
const itemPattern = /<li>([\s\S]*?)<\/li>/g;
const italicTagPattern = /<i>|<\/i>/g;
const linkTagPattern = /<a href="[^"]*">|<\/a>/g;

function findClosingTag(text: string, start: number, tag: "i" | "a") {
  const pattern = tag === "i" ? italicTagPattern : linkTagPattern;
  let depth = 1;
  for (const match of text.matchAll(pattern)) {
    if (match.index < start) continue;
    if (tag === "i") {
      depth += match[0] === "<i>" ? 1 : -1;
    } else {
      depth += match[0].startsWith("<a ") ? 1 : -1;
    }
    if (depth === 0) return match.index;
  }
  return -1;
}

function isExternalHref(href: string) {
  if (!/^https?:\/\//i.test(href) || /\s/.test(href)) return false;
  try {
    const { protocol } = new URL(href);
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
}

function parseInline(text: string, allowLinks = true): DocumentInline[] {
  const content: DocumentInline[] = [];
  const pushText = (value: string) => {
    if (value) content.push({ type: "text", text: value });
  };
  let cursor = 0;
  let index = 0;

  while (index < text.length) {
    if (text.startsWith("<i>", index)) {
      const contentStart = index + 3;
      const close = findClosingTag(text, contentStart, "i");
      if (close !== -1) {
        pushText(text.slice(cursor, index));
        content.push({
          type: "italic",
          content: parseInline(text.slice(contentStart, close), allowLinks),
        });
        index = close + 4;
        cursor = index;
        continue;
      }
    }

    if (allowLinks && text.startsWith('<a href="', index)) {
      const opening = /^<a href="([^"]*)">/.exec(text.slice(index));
      if (opening && isExternalHref(opening[1])) {
        const contentStart = index + opening[0].length;
        const close = findClosingTag(text, contentStart, "a");
        if (close !== -1) {
          pushText(text.slice(cursor, index));
          content.push({
            type: "link",
            href: opening[1],
            content: parseInline(text.slice(contentStart, close), false),
          });
          index = close + 4;
          cursor = index;
          continue;
        }
      }
    }

    index += 1;
  }

  pushText(text.slice(cursor));
  return content;
}

function parseListItems(inner: string): DocumentInline[][] | null {
  const items: DocumentInline[][] = [];
  let cursor = 0;
  for (const match of inner.matchAll(itemPattern)) {
    if (inner.slice(cursor, match.index).trim()) return null;
    items.push(parseInline(match[1].trim()));
    cursor = match.index + match[0].length;
  }
  if (!items.length || inner.slice(cursor).trim()) return null;
  return items;
}

export function parseDocumentBody(body: string): DocumentBlock[] {
  const blocks: DocumentBlock[] = [];
  let paragraph = "";
  let cursor = 0;

  function flushParagraph() {
    for (const line of paragraph.split(/\r?\n/)) {
      const text = line.trim();
      if (text) {
        blocks.push({ type: "paragraph", content: parseInline(text) });
      }
    }
    paragraph = "";
  }

  for (const match of body.matchAll(listPattern)) {
    paragraph += body.slice(cursor, match.index);
    const items = parseListItems(match[1]);
    if (items) {
      flushParagraph();
      blocks.push({ type: "list", items });
    } else {
      paragraph += match[0];
    }
    cursor = match.index + match[0].length;
  }

  paragraph += body.slice(cursor);
  flushParagraph();
  return blocks;
}
