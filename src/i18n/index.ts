import { en } from "./en";
import { ja } from "./ja";
import { ro } from "./ro";
import type { LanguageCode } from "../types/electrical";
import type { Translation } from "./types";

export const LANGUAGE_STORAGE_KEY = "ohm-formula-language";

export const languages: LanguageCode[] = ["en", "ja", "ro"];

export const translations: Record<LanguageCode, Translation> = {
  en,
  ja,
  ro,
};

export const getStoredLanguage = (): LanguageCode => {
  if (typeof window === "undefined") {
    return "en";
  }

  const storedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
  return languages.includes(storedLanguage as LanguageCode)
    ? (storedLanguage as LanguageCode)
    : "en";
};

export type { Translation } from "./types";
