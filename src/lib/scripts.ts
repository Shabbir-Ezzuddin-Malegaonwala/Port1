/** One letter from each language's own script, keyed by the names in career.ts. */
const SYMBOLS: Record<string, string> = {
  English: "Aa",
  Hindi: "अ",
  Gujarati: "અ",
  Marathi: "म",
  Arabic: "ع",
};

/** Manrope has none of these scripts, so system faces that do come first. */
export const SCRIPT_FONT =
  '"Nirmala UI", "Kohinoor Devanagari", "Kohinoor Gujarati", "Gujarati Sangam MN", "Noto Sans Devanagari", "Noto Sans Gujarati", "Noto Sans Arabic", "Noto Naskh Arabic", "Geeza Pro", "Segoe UI", Tahoma, sans-serif';

/** Falls back to the initial for a language added without a symbol. */
export const scriptSymbol = (language: string) =>
  SYMBOLS[language] ?? language.slice(0, 1);
