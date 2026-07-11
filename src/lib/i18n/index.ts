import { cookies } from "next/headers";
import { LOCALE_COOKIE } from "@/lib/auth-constants";
import { defaultLocale, isLocale, type Locale } from "./config";
import en, { type Dictionary } from "./dictionaries/en";
import pt from "./dictionaries/pt";

const dictionaries: Record<Locale, Dictionary> = { en, pt };

export async function getLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const value = cookieStore.get(LOCALE_COOKIE)?.value;
  return value && isLocale(value) ? value : defaultLocale;
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary, Locale };
