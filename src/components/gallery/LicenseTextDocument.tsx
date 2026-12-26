"use client";

import { ArrowLeft } from "@carbon/icons-react";
import Link from "next/link";
import { useLanguage } from "@/app/language";
import type { Locale } from "./catalog";
import { GalleryFooter } from "./GalleryFooter";
import { TopBar } from "./TopBar";
import {
  licenseLabel,
  type LicenseTextRecord,
} from "./third-party-notice-types";
import "./gallery.css";

const copy = {
  en: {
    back: "Third Party Notice",
    packages: "Applicable packages",
    view: (count: number) =>
      `View ${count} ${count === 1 ? "package" : "packages"} using this license`,
  },
  zh: {
    back: "第三方软件声明",
    packages: "适用软件包",
    view: (count: number) => `查看使用该许可证的 ${count} 个软件包`,
  },
};

type LicenseSection = { heading?: string; paragraphs: string[] };

function licenseSections(text: string) {
  // Reflow hard-wrapped license files as prose. Keep the stored text intact.
  const blocks = text
    .replace(/^\*+ *| *\*+$/gm, "")
    .replace(/^[-=]{3,}$/gm, "")
    .replace(/\[Notices\]\(#notices\)/g, "Notices")
    .trim()
    .split(/\n\s*\n/);

  const sections: LicenseSection[] = [];
  for (const [index, block] of blocks.entries()) {
    const [first, ...lines] = block.trim().split("\n");
    const isHeading =
      (index === 0 && !first.startsWith("Copyright")) ||
      /^(?:#{1,2} |Section \d+ -- |Exhibit [AB] - |APPENDIX: )/.test(first) ||
      /^(?:GNU GENERAL PUBLIC LICENSE|SIL OPEN FONT LICENSE )/.test(first) ||
      /^(?:PREAMBLE|DEFINITIONS|PERMISSION & CONDITIONS|TERMINATION|DISCLAIMER)$/i.test(
        first,
      ) ||
      (!lines.length && /^\d+\. [A-Z]/.test(first));
    if (isHeading || !sections.length) {
      sections.push({
        heading: isHeading ? first.replace(/^#{1,2} /, "") : undefined,
        paragraphs: [],
      });
    }
    const paragraph = (isHeading ? lines.join("\n") : block).trim();
    if (paragraph) sections.at(-1)!.paragraphs.push(paragraph);
  }
  return sections;
}

export function LicenseTextDocument({
  license,
  packageCount,
  initialLanguage,
}: {
  license: LicenseTextRecord;
  packageCount: number;
  initialLanguage?: Locale;
}) {
  const [lang, setLang] = useLanguage(initialLanguage);
  const t = copy[lang];

  return (
    <div className="snapshot" lang={lang === "zh" ? "zh-CN" : "en"}>
      <TopBar section="copyright" lang={lang} onLanguage={setLang} />
      <main className="snap-shell snap-main snap-document snap-license">
        <Link className="snap-document-back" href="/copyright/third-patry">
          <ArrowLeft size="1.15em" aria-hidden="true" />
          <span>{t.back}</span>
        </Link>
        <h1>{licenseLabel(license)}</h1>
        {licenseSections(license.text).map(({ heading, paragraphs }, index) => (
          <section key={index} lang="en">
            {heading && <h2>{heading}</h2>}
            {paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </section>
        ))}
        <section>
          <h2>{t.packages}</h2>
          <Link href={`/copyright/third-patry#license-${license.id}`}>
            <span>{t.view(packageCount)}</span>
          </Link>
        </section>
      </main>
      <GalleryFooter />
    </div>
  );
}
