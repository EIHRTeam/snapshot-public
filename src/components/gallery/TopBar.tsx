import { Globe2, Aperture } from "lucide-react";
import { type Locale, copy } from "./catalog";
import "./gallery.css";

const profiles = [
  { icon: "github", label: "GitHub", href: "https://github.com/EIHRTeam" },
  {
    icon: "skland",
    label: "森空岛",
    href: "https://www.skland.com/profile?id=5845145379946",
  },
  {
    icon: "bilibili",
    label: "Bilibili",
    href: "https://space.bilibili.com/3546749463431245",
  },
];

export function TopBar({
  lang,
  onLanguage,
}: {
  lang: Locale;
  onLanguage: (lang: Locale) => void;
}) {
  return (
    <header className="snap-top">
      <div className="snap-shell">
        <a
          className="snap-brand"
          href="https://eihrteam.org/"
          target="_blank"
          rel="noreferrer"
          aria-label="Snapshot · EIHRTeam"
        >
          <Aperture size={27} strokeWidth={1.6} />
          Snapshot
        </a>
        <nav>
          <div className="snap-socials">
            {profiles.map(({ href, label, icon }) => (
              <a
                key={href}
                href={href}
                rel="me"
                className="snap-social"
                aria-label={label}
                title={label}
              >
                <img
                  alt=""
                  src={`/${icon}.svg`}
                  width={icon === "skland" ? 18 : 16}
                  height={icon === "skland" ? 18 : 16}
                />
              </a>
            ))}
          </div>
          <span className="snap-rule" aria-hidden="true" />
          <button
            className="snap-lang"
            title={copy[lang].language}
            aria-label={copy[lang].language}
            onClick={() => onLanguage(lang === "en" ? "zh" : "en")}
          >
            <Globe2 size={17} />
            {lang === "en" ? "EN" : "简中"}
          </button>
        </nav>
      </div>
    </header>
  );
}
