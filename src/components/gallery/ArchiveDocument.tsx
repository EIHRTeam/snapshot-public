"use client";

import { ArrowUpRight } from "@carbon/icons-react";
import Link from "next/link";
import { useLanguage } from "@/app/language";
import { type DocumentSection, type Locale, copy } from "./catalog";
import { DocumentContent } from "./DocumentContent";
import { GalleryFooter } from "./GalleryFooter";
import { contentLicense, designLicense, sourceLicense } from "./site-licenses";
import { TopBar } from "./TopBar";
import "./gallery.css";

const team = "https://github.com/EIHRTeam";

const meta = {
  project: "A Endfield Industries Human Resource Team Project",
  commit: "Commit: ",
  buildTime: "Build Time: ",
  unknown: "unknown",
};

const documents = {
  en: {
    about: [
      {
        body: "The Snapshot project is a collection of images about characters, weapons and threats from <i>Arknights: Endfield</i>, developed and operated by the Endfield Industries Human Resource Team (EIHRTeam), which intended to provide a comprehensive and easy-to-get resource for the community and content creators.\nUnless otherwise noted, images, videos, text and other site content are licensed under CC BY-NC 3.0 CN. The interface design is licensed under CC BY-NC-SA 3.0 CN. Both licenses require attribution and restrict use to noncommercial purposes. The ShareAlike condition applies to adaptations of the design.\nSnapshot is a free and open source project. You may use, modify and redistribute the website’s source code under the Apache License, Version 2.0.",
        link: { text: "Copyright Notice", href: "/copyright" },
      },
      {
        heading: "Credits",
        body: 'We would like to extend our gratitude to the following individuals for their contributions and support to this project:<ul><li><a href="https://github.com/ZengXiaoPi">ZengXiaoPi</a> - Technological Support</li><li><a href="https://space.bilibili.com/365982876">咸、</a> - UI Design Advisory</li></ul>',
      },
      {
        heading: "About Us",
        body: "Endfield Industries Human Resource Team (EIHRTeam) is the Joint Engineering Working Group of the <i>Arknights: Endfield</i> Wiki Editorial Team at the game's official community platform SKLAND, dedicated to documenting and building around the game.",
        link: { text: "Visit GitHub", href: team },
      },
      {
        heading: "Disclaimer",
        body: "The Endfield Industries Human Resource Team (EIHRTeam) is a organisation formed by players; it has no financial ties or affiliation with Shanghai Hypergryph Network Technology Co., Ltd. or its associated entities (Hypergryph); it is not endorsed by Hypergryph, and its actions do not represent the views of Hypergryph.",
      },
    ],
    copyright: [
      {
        heading: "Site content",
        body: "Unless otherwise noted, images, videos, text and other site content are licensed under Creative Commons Attribution-NonCommercial 3.0 China Mainland (CC BY-NC 3.0 CN).\nYou may copy, adapt and share these works for noncommercial purposes. Indicate when you have modified a work. When sharing the original or an adaptation, give credit and retain copyright notices as required by the license. Include a copy of the license or a link to it when sharing the original.",
        link: { text: "Read the content license", href: contentLicense },
      },
      {
        heading: "Interface design",
        body: "The website’s interface design, including layout, typography and colors, is licensed under Creative Commons Attribution-NonCommercial-ShareAlike 3.0 China Mainland (CC BY-NC-SA 3.0 CN).",
        link: { text: "Read the design license", href: designLicense },
      },
      {
        heading: "Source code",
        body: "The source code of the Snapshot project is licensed under the Apache License, Version 2.0.",
        link: { text: "Read License", href: sourceLicense },
      },
      {
        heading: "Third-party software",
        body: "License notices for the open-source packages and fonts used by Snapshot are published with the original license texts.",
        link: { text: "Third Party Notice", href: "/copyright/third-patry" },
      },
    ],
  },
  zh: {
    about: [
      {
        body: "Snapshot 是由终末地工业人事部（EIHRTeam）运营的《明日方舟：终末地》的非官方图集，收录角色、武器以及威胁的模型渲染图。\nSnapshot 是自由及开放源代码（FOSS）项目，任何人都可以在遵守 Apache Licence, Version 2.0 规定的前提下合法的使用、修改与再分发本项目的源代码，我们也欢迎您在 GitHub 上对本项目提出意见与建议。\n若无另行说明，本站图片、视频和文字等内容均采用 知识共享 署名-非商业性使用 3.0中国大陆 协议授权，您可以在遵守该协议的前提下自由转载、编辑与使用这些内容。",
        link: { text: "查看版权声明", href: "/copyright" },
      },
      {
        heading: "鸣谢",
        body: '<ul><li><a href="https://github.com/ZengXiaoPi">曾小皮</a> - 技术支持</li><li><a href="https://space.bilibili.com/365982876">咸、</a> - UI 设计建议</li></ul>',
      },
      {
        heading: "关于我们",
        body: "终末地工业人事部（EIHRTeam）是森空岛《明日方舟：终末地》Wiki 编辑团队下设的联合工程工作组。",
        link: { text: "查看 GitHub 主页", href: team },
      },
      {
        heading: "免责声明",
        body: "终末地工业人事部是由玩家自发组建的组织，与上海鹰角网络科技有限公司及其关联实体（“鹰角网络”）不存在隶属组织或资金关系。本组织未获得鹰角网络背书，行为亦均不代表鹰角网络的立场。\n本网站不是森空岛《明日方舟：终末地》Wiki 的一部分，也并不由鹰角网络运营或受其支持。\n本网站所展示的角色、武器及威胁渲染图均非游戏内实机画面，仅供预览参考，不代表游戏内最终品质。",
      },
    ],
    copyright: [
      {
        heading: "网站内容",
        body: "若无另行说明，本站的图片、视频、文字等内容适用 知识共享 署名-非商业性使用 3.0 中国大陆 许可协议（CC BY-NC 3.0 CN）。\n您可以出于非商业目的复制、改编和传播作品。如对原作有改动，须明确标注。\n发行或公开传播原作及其演绎作品时，须按协议署名、注明原作名称并保留著作权声明。提供原作时，还须附上协议全文或链接。",
        link: { text: "阅读 CC BY-NC 3.0 CN 协议全文", href: contentLicense },
      },
      {
        heading: "界面设计",
        body: "本站的页面布局、排版、配色等界面设计适用 知识共享 署名-非商业性使用-相同方式共享 3.0 中国大陆 许可协议（CC BY-NC-SA 3.0 CN）。",
        link: { text: "阅读 CC BY-NC-SA 3.0 CN 协议全文", href: designLicense },
      },
      {
        heading: "网站源代码",
        body: "Snapshot 的源代码采用 Apache License, Version 2.0 授权。您可以依照许可条款使用、修改和分发本站的源代码。",
        link: { text: "阅读许可证全文", href: sourceLicense },
      },
      {
        heading: "第三方软件和字体",
        body: "本站使用的第三方软件包和字体受各自的许可条款约束。相关版权声明和许可证原文见《开放源代码许可》。",
        link: { text: "查看开放源代码许可", href: "/copyright/third-patry" },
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
  const commit = process.env.NEXT_PUBLIC_BUILD_COMMIT;
  const buildTime = process.env.NEXT_PUBLIC_BUILD_TIME;
  return (
    <div className="snapshot" lang={lang === "zh" ? "zh-CN" : "en"}>
      <TopBar section={section} lang={lang} onLanguage={setLang} />
      <main className="snap-shell snap-main snap-document">
        {section === "about" ? (
          <>
            <h1>Snapshot</h1>
            <p className="snap-document-meta">
              {meta.project}
              <br />
              {meta.commit}
              {commit && commit !== "unknown" ? commit : meta.unknown}
              <br />
              {meta.buildTime}
              {buildTime ? `${buildTime} UTC+8` : meta.unknown}
            </p>
          </>
        ) : (
          <h1>{t.copyrightTitle}</h1>
        )}
        {documents[lang][section].map(({ heading, body, link }) => (
          <section key={heading ?? section}>
            {heading && <h2>{heading}</h2>}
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
