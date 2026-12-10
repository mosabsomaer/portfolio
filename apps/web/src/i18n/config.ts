export const locales = ["en", "ar"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: string | undefined): value is Locale {
	return locales.includes(value as Locale);
}

export function getDirection(locale: Locale): "ltr" | "rtl" {
	return locale === "ar" ? "rtl" : "ltr";
}

export function getAlternateLocale(locale: Locale): Locale {
	return locale === "ar" ? "en" : "ar";
}

export function localizePath(path: string, locale: Locale): string {
	const rest = path.replace(/^\/(en|ar)(?=\/|$)/, "");
	return `/${locale}${rest || "/"}`;
}

export type Localized<T = string> = Record<Locale, T>;
