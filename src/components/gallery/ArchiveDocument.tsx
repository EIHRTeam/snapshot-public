"use client";

import { ArrowUpRight } from "@carbon/icons-react";
import Link from "next/link";
import { useLanguage } from "@/app/language";
import { type DocumentSection, type Locale, copy } from "./catalog";
import { DocumentContent } from "./DocumentContent";
import { GalleryFooter } from "./GalleryFooter";
import { TopBar } from "./TopBar";
import "./gallery.css";

const team = "https://github.com/EIHRTeam";
const contentLicense =
  "https://creativecommons.org/licenses/by-nc-sa/3.0/cn/legalcode.zh-hans";
const sourceLicense =
  "https://github.com/EIHRTeam/snapshot-public/blob/main/LICENSE";

const documents = {
  en: {
    about: [
      {
        body: "The Snapshot project is a collection of images about characters, weapons and threats from <i>Arknights: Endfield</i>, which intended to provide a comprehensive and easy-to-get resource for the community and content creators.\nSnapshot is a free and open source project, anyone may leaglly use, adopt and redistribute the source code of this website, in compliance with the terms of the Apache License, Version 2.0.",
      },
      {
        heading: "Credits",
        body: "We would like to extend our gratitude to the following individuals for their contributions and support to this project:<ul><li>曾小皮 - Technological Support</li><li>咸、 - UI Design Advisory</li></ul>",
      },
      {
        heading: "About Us",
        body: "Endfield Industries Human Resource Team (EIHRTeam) is the Joint Engineering Working Group of the Arknights: Endfield Wiki Editorial Team at the game's official community platform SKLAND, dedicated to documenting and building around the game.",
        link: { text: "Visit GitHub", href: team },
      },
      {
        heading: "Disclaimer",
        body: "The Endfield Industries Human Resource Team (EIHRTeam) is a organisation formed by players; it has no financial ties or affiliation with Shanghai Hypergryph Network Technology Co., Ltd. or its associated entities (Hypergryph); it is not endorsed by Hypergryph, and its actions do not represent the views of Hypergryph.",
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
        heading: "Third-party software",
        body: "License notices for the open-source packages and fonts used by Snapshot are published with the original license texts.",
        link: { text: "Third Party Notice", href: "/copyright/third-patry" },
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
        heading: "第三方软件",
        body: "Snapshot 使用的开源软件包及字体的许可证声明与许可证原文单独发布。",
        link: { text: "第三方软件声明", href: "/copyright/third-patry" },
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
  const commit = process.env.NEXT_PUBLIC_BUILD_COMMIT ?? "unknown";
  const buildTime = process.env.NEXT_PUBLIC_BUILD_TIME ?? "unknown";
  return (
    <div className="snapshot" lang={lang === "zh" ? "zh-CN" : "en"}>
      <TopBar section={section} lang={lang} onLanguage={setLang} />
      <main className="snap-shell snap-main snap-document">
        {section === "about" ? (
          <>
            <h1>Snapshot</h1>
            <p className="snap-document-meta">
              A Endfield Industries Human Resource Team Project
              <br />
              Commit: {commit}
              <br />
              Build Time: {buildTime} UTC+8
            </p>
          </>
        ) : (
          <h1>{t.copyrightTitle}</h1>
        )}
        {documents[lang][section].map(({ heading, body, link }) => (
          <section key={heading}>
            <h2>{heading}</h2>
            <DocumentContent body={body} />
            {link && (
              <Link href={link.href}>
                <span>{link.text}</span>
                <ArrowUpRight size="1em" aria-hidden="true" />
              </Link>
            )}
          </section>
        ))}
      </main>
      <GalleryFooter />
    </div>
  );
}
