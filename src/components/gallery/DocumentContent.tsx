import { ArrowUpRight } from "@carbon/icons-react";
import { parseDocumentBody, type DocumentInline } from "./document-content";
import "./gallery.css";

function renderInline(content: DocumentInline[]) {
  return content.map((part, index) => {
    if (part.type === "italic") {
      return <i key={index}>{renderInline(part.content)}</i>;
    }
    if (part.type === "link") {
      return (
        <a key={index} href={part.href}>
          <span>{renderInline(part.content)}</span>
          <ArrowUpRight size="1em" aria-hidden="true" />
        </a>
      );
    }
    return part.text;
  });
}

export function DocumentContent({ body }: { body: string }) {
  return parseDocumentBody(body).map((block, index) =>
    block.type === "paragraph" ? (
      <p key={index}>{renderInline(block.content)}</p>
    ) : (
      <ul key={index}>
        {block.items.map((item, itemIndex) => (
          <li key={itemIndex}>{renderInline(item)}</li>
        ))}
      </ul>
    ),
  );
}
