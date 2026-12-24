"use client";

import { useLanguage } from "@/app/language";
import { type DocumentSection, type Locale, copy } from "./catalog";
import { GalleryFooter } from "./GalleryFooter";
import { TopBar } from "./TopBar";
import "./gallery.css";

const team = "https://eihrteam.org/";
const contentLicense =
  "https://creativecommons.org/licenses/by-nc-sa/3.0/cn/legalcode.zh-hans";
const sourceLicense =
  "https://github.com/EIHRTeam/snapshot-public/blob/main/LICENSE";

const documents = {
  en: {
    about: [
      {
        heading: "The archive",
        body: "Snapshot collects images of characters, weapons and threats from Arknights: Endfield. Search by English or Chinese name, filter by image type or game version, and select one or more originals to download.",
      },
      {
        heading: "The team",
        body: "Endfield Industries Human Resource Team (EIHRTeam) is a group of players who contribute to the SKLAND Arknights: Endfield Wiki. We built this archive to share the images we use in the wiki.",
        link: { text: "Visit EIHRTeam", href: team },
      },
    ],
    copyright: [
      {
        heading: "Archive content",
        body: "Unless otherwise stated, content on this site is available under the Creative Commons Attribution-NonCommercial-ShareAlike 3.0 China Mainland license. Credit the author, use the work only for noncommercial purposes and share adaptations under the same license.",
        link: { text: "Read the content license", href: contentLicense },
      },
      {
        heading: "Source code",
        body: "The source code for Snapshot is licensed under the Apache License, Version 2.0.",
        link: { text: "Read the Apache License", href: sourceLicense },
      },
      {
        heading: "Independence",
        body: "EIHRTeam has no financial ties to or affiliation with Shanghai Hypergryph Network Technology Co., Ltd. or its associated entities. Hypergryph does not endorse the team, and the team does not speak for Hypergryph.",
      },
    ],
  },
  zh: {
    about: [
      {
        heading: "关于图库",
        body: "Snapshot 收录《明日方舟：终末地》的角色、武器和威胁图片。你可以搜索中文或英文名称，按图片类型和游戏版本筛选，再选择一张或多张原图下载。",
      },
      {
        heading: "关于团队",
        body: "终末地工业人事部（EIHRTeam）由参与森空岛《明日方舟：终末地》百科编辑的玩家组成。我们建立了这个图库，方便大家查找和使用百科中的图片。",
        link: { text: "访问团队网站", href: team },
      },
    ],
    copyright: [
      {
        heading: "网站内容",
        body: "除另有说明外，本站内容采用知识共享署名－非商业性使用－相同方式共享 3.0 中国大陆许可协议。使用作品时请注明作者，仅限非商业用途。分享改编作品时，请沿用相同的许可协议。",
        link: { text: "阅读内容许可协议", href: contentLicense },
      },
      {
        heading: "源代码",
        body: "Snapshot 的源代码采用 Apache 许可协议 2.0 版。",
        link: { text: "阅读 Apache 许可协议", href: sourceLicense },
      },
      {
        heading: "独立性声明",
        body: "终末地工业人事部与上海鹰角网络科技有限公司及其关联公司没有经济往来或隶属关系。团队未获鹰角网络背书，其行为与观点不代表鹰角网络。",
      },
    ],
  },
};

export function ArchiveDocument({
  section,
  initialLanguage,
}: {
  section: DocumentSection;
  initialLanguage?: Locale;
}) {
  const [lang, setLang] = useLanguage(initialLanguage);
  const t = copy[lang];
  return (
    <div className="snapshot" lang={lang === "zh" ? "zh-CN" : "en"}>
      <TopBar section={section} lang={lang} onLanguage={setLang} />
      <main className="snap-shell snap-main snap-document">
        <h1>{section === "about" ? t.about : t.copyrightTitle}</h1>
        {documents[lang][section].map(({ heading, body, link }) => (
          <section key={heading}>
            <h2>{heading}</h2>
            <p>{body}</p>
            {link && <a href={link.href}>{link.text} ↗</a>}
          </section>
        ))}
      </main>
      <GalleryFooter />
    </div>
  );
}
