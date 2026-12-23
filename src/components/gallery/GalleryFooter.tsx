import { type Locale, copy } from "./catalog";
import "./gallery.css";

const contentLicenseLink = {
  href: "https://creativecommons.org/licenses/by-nc-sa/3.0/cn/legalcode.zh-hans",
  target: "_blank",
  rel: "license noreferrer",
};

export function GalleryFooter({ lang }: { lang: Locale }) {
  const t = copy[lang];
  return (
    <footer
      className="snap-shell snap-credit"
      lang={lang === "zh" ? "zh-CN" : "en"}
    >
      <div lang="en">
        <h2>Snapshot</h2>
        <p>A Endfield Industries Human Resource Team Project</p>
      </div>
      <p className="snap-copyright">{t.copyright}</p>
      <p>
        {t.contentLicense} <a {...contentLicenseLink}>{t.contentLicenseName}</a>
        {lang === "zh" ? "。" : "."}
      </p>
      <p>
        {t.sourceLicense}{" "}
        <a
          href="https://github.com/EIHRTeam/snapshot-public/blob/main/LICENSE"
          target="_blank"
          rel="noreferrer"
        >
          {t.sourceLicenseName}
        </a>
        {lang === "zh" ? "。" : "."}
      </p>
      <p className="snap-filings" lang="zh-CN">
        <a href="https://beian.miit.gov.cn/" target="_blank" rel="noreferrer">
          鄂ICP备2026034141号-1
        </a>
        <a
          href="https://beian.mps.gov.cn/#/query/webSearch?code=42011102006370"
          target="_blank"
          rel="noreferrer"
        >
          <img src="/police-badge.png" alt="" width={15} height={16} />
          鄂公网安备42011102006370号
        </a>
      </p>
      <a className="snap-cc-mark" {...contentLicenseLink}>
        <img src="/cc-by-nc-sa.svg" alt="CC BY-NC-SA" width={274} height={64} />
      </a>
    </footer>
  );
}
