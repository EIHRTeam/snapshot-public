"use client";

import { ArrowLeft, ArrowUpRight, ChevronDown } from "@carbon/icons-react";
import Link from "next/link";
import { useLanguage } from "@/app/language";
import { copy, type Locale } from "./catalog";
import { GalleryFooter } from "./GalleryFooter";
import { TopBar } from "./TopBar";
import {
  licenseHref,
  type NoticeGroup,
  type ThirdPartyPackage,
} from "./third-party-notice-types";
import "./gallery.css";
import "./third-party-notices.css";

const noticesCopy = {
  en: {
    title: "Third Party Notice",
    intro:
      "Snapshot was made possible by the following third party software and fonts.",
    read: "Read License",
    source: "Source code",
    other: "Expand",
    copyrights: "Copyright notices",
    selected: (pkg: ThirdPartyPackage) =>
      `Declared as ${pkg.declaredLicense}. Snapshot uses ${pkg.license}.`,
    original: "Original text",
  },
  zh: {
    title: "第三方软件声明",
    intro: "Snapshot 的诞生离不开以下第三方软件和字体的支持。",
    read: "阅读许可证",
    source: "源代码",
    other: "展开",
    copyrights: "版权声明",
    selected: (pkg: ThirdPartyPackage) =>
      `软件包声明的许可证为 ${pkg.declaredLicense}，Snapshot 采用 ${pkg.license}。`,
    original: "查看原文",
  },
};

function packageRow(pkg: ThirdPartyPackage, lang: Locale) {
  const t = noticesCopy[lang];
  const { name, version, repository, notices, legalDocuments } = pkg;
  const source =
    repository ??
    `https://www.npmjs.com/package/${name}/v/${version}?activeTab=code`;
  const copyrights = notices.map((notice) => <p key={notice}>{notice}</p>);

  return (
    <details className="snap-notice-package" key={`${name}@${version}`}>
      <summary>
        <span>{name}</span>
        <span className="snap-notice-version">{version}</span>
        <ChevronDown size="1em" aria-hidden="true" />
      </summary>
      <div className="snap-notice-details">
        {notices.length > 3 ? (
          <details className="snap-notice-file">
            <summary>
              {t.copyrights} ({notices.length})
              <ChevronDown size="1em" aria-hidden="true" />
            </summary>
            {copyrights}
          </details>
        ) : (
          copyrights
        )}
        {pkg.declaredLicense !== pkg.license && <p>{t.selected(pkg)}</p>}
        <a
          className="snap-notice-link snap-notice-source"
          href={source}
          target="_blank"
          rel="noreferrer"
          aria-label={`${t.source} · ${name} ${version}`}
        >
          <span>{t.source}</span>
          <ArrowUpRight size="1em" aria-hidden="true" />
        </a>
        {legalDocuments.map(({ filename, text }) => (
          <details className="snap-notice-file" key={filename}>
            <summary>
              {t.original} · {filename}
              <ChevronDown size="1em" aria-hidden="true" />
            </summary>
            <pre tabIndex={0}>{text}</pre>
          </details>
        ))}
      </div>
    </details>
  );
}

export function ThirdPartyNotices({
  groups,
  initialLanguage,
}: {
  groups: NoticeGroup[];
  initialLanguage?: Locale;
}) {
  const [lang, setLang] = useLanguage(initialLanguage);
  const t = noticesCopy[lang];

  return (
    <div className="snapshot" lang={lang === "zh" ? "zh-CN" : "en"}>
      <TopBar section="copyright" lang={lang} onLanguage={setLang} />
      <main className="snap-shell snap-main snap-document snap-notices">
        <Link className="snap-document-back" href="/copyright">
          <ArrowLeft size="1.15em" aria-hidden="true" />
          <span>{copy[lang].copyrightTitle}</span>
        </Link>
        <h1>{t.title}</h1>
        <p className="snap-document-intro">{t.intro}</p>
        {groups.map(({ id, label, packages, additional }) => (
          <section
            className="snap-notice-group"
            id={`license-${id}`}
            key={id}
            aria-labelledby={`license-title-${id}`}
          >
            <header>
              <h2 id={`license-title-${id}`}>{label}</h2>
              <Link
                className="snap-notice-link"
                href={licenseHref(id)}
                aria-label={`${t.read} · ${label}`}
              >
                <span>{t.read}</span>
              </Link>
            </header>
            {packages.map((pkg) => packageRow(pkg, lang))}
            {additional.length > 0 && (
              <details className="snap-notice-more">
                <summary>
                  <span>
                    {t.other} ({additional.length})
                  </span>
                  <ChevronDown size="1em" aria-hidden="true" />
                </summary>
                {additional.map((pkg) => packageRow(pkg, lang))}
              </details>
            )}
          </section>
        ))}
      </main>
      <GalleryFooter />
    </div>
  );
}
