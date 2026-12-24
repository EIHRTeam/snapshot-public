"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { Locale } from "@/components/gallery/catalog";

const LanguageContext = createContext<[Locale, (lang: Locale) => void] | null>(
  null,
);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useState<Locale>("en");
  return <LanguageContext value={language}>{children}</LanguageContext>;
}

// Isolated stories can set their own initial language outside the app layout.
export function useLanguage(initialLanguage: Locale = "en") {
  const local = useState(initialLanguage);
  return useContext(LanguageContext) ?? local;
}
