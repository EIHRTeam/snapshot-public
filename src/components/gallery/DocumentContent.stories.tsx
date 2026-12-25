import preview from "../../../.storybook/preview";
import { DocumentContent } from "./DocumentContent";

const meta = preview.meta({
  title: "Snapshot/DocumentContent",
  component: DocumentContent,
  parameters: { layout: "fullscreen" },
  args: {
    body: 'Paragraph text can include <i>italic emphasis</i> and <a href="https://example.com/one">one external link</a> or <a href="https://example.com/two">another external link</a>.<ul><li>First list item</li><li>Second item with <i>italic emphasis</i></li></ul>',
  },
  argTypes: {
    body: { control: "text" },
  },
  render: (args) => (
    <div className="snapshot" style={{ padding: 32 }}>
      <main className="snap-document">
        <section>
          <h2>Document content</h2>
          <DocumentContent {...args} />
        </section>
      </main>
    </div>
  ),
});

export const RichText = meta.story({});
