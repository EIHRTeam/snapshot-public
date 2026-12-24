import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Select } from "@base-ui/react/select";
import { SelectOptions } from "./FilterSelect";
import { Aperture, ChevronDown, Menu } from "lucide-react";
import {
  type DocumentSection,
  type GallerySection,
  type Locale,
  copy,
} from "./catalog";
import "./gallery.css";
import "./navigation.css";

const languages = [
  { value: "en", label: "English", lang: "en" },
  { value: "zh", label: "简体中文", lang: "zh-CN" },
] satisfies { value: Locale; label: string; lang: string }[];

const profiles = [
  { icon: "github", label: "GitHub", href: "https://github.com/EIHRTeam" },
  {
    icon: "bilibili",
    label: "Bilibili",
    href: "https://space.bilibili.com/3546749463431245",
  },
  {
    icon: "skland",
    label: "森空岛",
    href: "https://www.skland.com/profile?id=5845145379946",
  },
];

type Section = GallerySection | DocumentSection;
type NavLayout = "desktop" | "mobile";

export function TopBar({
  section = "characters",
  lang,
  onLanguage,
}: {
  section?: Section;
  lang: Locale;
  onLanguage: (lang: Locale) => void;
}) {
  const menu = useRef<HTMLDialogElement>(null);
  const [openPicker, setOpenPicker] = useState<NavLayout | null>(null);
  const t = copy[lang];

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 800px)");
    function onLayoutChange() {
      setOpenPicker(null);
      if (desktop.matches) menu.current?.close();
    }
    desktop.addEventListener("change", onLayoutChange);
    return () => desktop.removeEventListener("change", onLayoutChange);
  }, []);

  async function closeMenu() {
    const panel = menu.current;
    if (!panel?.open || panel.hasAttribute("data-closing")) return;

    // Keep the native dialog in the top layer until its exit finishes in WebKit.
    panel.setAttribute("data-closing", "");
    await Promise.allSettled(panel.getAnimations().map((a) => a.finished));
    if (panel.hasAttribute("data-closing")) {
      panel.close();
      panel.removeAttribute("data-closing");
    }
  }

  function toggleMenu() {
    const panel = menu.current;
    if (panel?.hasAttribute("data-closing")) {
      panel.removeAttribute("data-closing");
    } else if (panel?.open) {
      void closeMenu();
    } else {
      panel?.showModal();
    }
  }

  function link(id: Section, label: string) {
    return (
      <Link
        href={id === "characters" ? "/" : "/" + id}
        aria-current={section === id ? "page" : undefined}
        onClick={closeMenu}
      >
        {label}
      </Link>
    );
  }

  const brand = (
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
  );

  const galleries = (
    <div className="snap-nav-group">
      {link("characters", t.galleries.characters.title)}
      {link("weapons", t.galleries.weapons.title)}
      {link("threats", t.galleries.threats.title)}
    </div>
  );

  const documentLinks = (
    <>
      {link("about", t.about)}
      {link("copyright", t.copyright)}
    </>
  );

  const socials = (
    <div className="snap-socials">
      {profiles.map(({ href, label, icon }) => (
        <a key={href} href={href} rel="me" aria-label={label} title={label}>
          <img alt="" src={`/${icon}.svg`} width={24} height={24} />
        </a>
      ))}
    </div>
  );

  function languagePicker(layout: NavLayout) {
    const mobile = layout === "mobile";
    return (
      <div className="snap-lang">
        {mobile && <span>{t.language}</span>}
        <Select.Root<Locale>
          items={languages}
          value={lang}
          modal={false}
          open={openPicker === layout}
          onOpenChange={(open) => setOpenPicker(open ? layout : null)}
          onValueChange={(value) => {
            if (value) onLanguage(value);
          }}
        >
          <Select.Trigger className="snap-filter" aria-label={t.language}>
            <Select.Value />
            <ChevronDown size={18} strokeWidth={1.8} aria-hidden="true" />
          </Select.Trigger>
          <SelectOptions
            items={languages}
            align="end"
            container={mobile ? menu : undefined}
          />
        </Select.Root>
      </div>
    );
  }

  return (
    <header className="snap-top snap-shell">
      <div className="snap-nav-row">
        {brand}
        <nav className="snap-desktop-nav" aria-label={t.navigation}>
          {galleries}
          {documentLinks}
        </nav>
        <div className="snap-desktop-actions">
          {socials}
          {languagePicker("desktop")}
        </div>
        <button
          className="snap-menu-toggle"
          aria-label={t.openMenu}
          aria-haspopup="dialog"
          onClick={toggleMenu}
        >
          <Menu size={26} strokeWidth={1.5} />
        </button>
      </div>
      <dialog
        ref={menu}
        className="snap-menu"
        aria-label={t.navigation}
        onCancel={(event) => {
          event.preventDefault();
          void closeMenu();
        }}
      >
        <div className="snap-nav-row">
          {brand}
          <button
            className="snap-menu-toggle"
            autoFocus
            aria-label={t.closeMenu}
            onClick={toggleMenu}
          >
            <Menu className="snap-menu-icon" size={26} strokeWidth={1.5} />
          </button>
        </div>
        <nav className="snap-mobile-nav" aria-label={t.navigation}>
          {galleries}
          <div className="snap-nav-group">{documentLinks}</div>
        </nav>
        {socials}
        {languagePicker("mobile")}
      </dialog>
    </header>
  );
}
