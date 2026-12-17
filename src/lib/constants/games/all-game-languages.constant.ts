const ALL_GAME_LANGUAGES = [
  "En",
  "En-US",
  "En-GB",
  "Es",
  "Es-ES",
  "Es-MX",
  "Es-XL",
  "Ca",
  "Pt",
  "Pt-BR",
  "Pt-PT",
  "It",
  "Fr",
  "Ge",
  "De",
  "Nl",
  "Hu",
  "Sv",
  "Cs",
  "No",
  "Da",
  "Pl",
  "Fi",
  "Ro",
  "Eu",
  "Ja",
  "Ko",
  "Ru",
  "Uk",
  "Yi",
  "Zh",
  "Zh-Hans",
  "Zh-Hant",
  "Ar",
  "Kw",
] as const;

export const ALL_GAME_LANGUAGES_SET: ReadonlySet<
  (typeof ALL_GAME_LANGUAGES)[number]
> = new Set(ALL_GAME_LANGUAGES);

export default ALL_GAME_LANGUAGES;
