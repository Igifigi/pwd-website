export type Locale = "pl" | "en";

export type Localized<T = string> = Record<Locale, T>;

export function getLocalized<T>(field: Localized<T>, locale: Locale): T {
  return field[locale];
}
