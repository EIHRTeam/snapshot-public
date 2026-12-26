import { contentLicense, designLicense, sourceLicense } from "./site-licenses";
import "./gallery.css";

const licenseLink = {
  target: "_blank",
  rel: "license noreferrer",
};

export function GalleryFooter() {
  return (
    <footer className="snap-shell snap-credit" lang="en">
      <div>
        <h2>Snapshot</h2>
        <p>A Endfield Industries Human Resource Team Project</p>
      </div>
      <p className="snap-copyright">
        Copyright © 2027 EIHRTeam. Some Rights Reserved.
      </p>
      <p>
        Unless otherwise stated, site content is licensed under{" "}
        <a href={contentLicense} {...licenseLink}>
          Creative Commons Attribution-NonCommercial 3.0 China Mainland
        </a>
        .
      </p>
      <p>
        The interface design, including layout, typography and colors, is
        licensed under{" "}
        <a href={designLicense} {...licenseLink}>
          Creative Commons Attribution-NonCommercial-ShareAlike 3.0 China
          Mainland
        </a>
        .
      </p>
      <p>
        The website’s source code is licensed under the{" "}
        <a href={sourceLicense} {...licenseLink}>
          Apache License, Version 2.0
        </a>
        .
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
      <a className="snap-cc-mark" href={contentLicense} {...licenseLink}>
        <img src="/cc-by-nc.svg" alt="CC BY-NC-SA" width={274} height={64} />
      </a>
    </footer>
  );
}
