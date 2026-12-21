export const languages = {
  ru: ["Русский", "RU", "Загрузка", "Ошибка загрузки", "Повторить"],
  uk: ["Українська", "UA", "Завантаження", "Помилка завантаження", "Повторити"],
  en: ["English", "EN", "Loading", "Could not load", "Retry"],
  de: ["Deutsch", "DE", "Laden", "Laden fehlgeschlagen", "Erneut versuchen"],
  fr: ["Français", "FR", "Chargement", "Échec du chargement", "Réessayer"],
  es: ["Español", "ES", "Cargando", "Error al cargar", "Reintentar"],
  zh: ["简体中文", "ZH", "加载中", "加载失败", "重试"],
  it: ["Italiano", "IT", "Caricamento", "Caricamento non riuscito", "Riprova"],
} as const;

export type Language = keyof typeof languages;
const saved = localStorage.getItem("language");
export const initialLanguage: Language =
  saved && Object.hasOwn(languages, saved) ? (saved as Language) : "ru";

type Dictionary = Record<string, string>;
const dictionaries = import.meta.glob<Dictionary>("./locales/*.json", {
  import: "default",
});

const schoolDictionaries = import.meta.glob<Dictionary>(
  "../school/locales/*.json",
  { import: "default" },
);
const schoolNotes = import.meta.glob<Dictionary>("../school/notes.*.json", {
  import: "default",
});
export async function loadLanguage(lang: Language) {
  const [notes, dict, school] = await Promise.all([
    schoolNotes["../school/notes." + lang + ".json"](),
    lang === "ru" || lang === "uk"
      ? null
      : dictionaries[`./locales/${lang}.json`](),
    lang === "ru"
      ? null
      : schoolDictionaries[`../school/locales/${lang}.json`](),
  ]);
  function text(value: string) {
    if (!/[а-яёіїєґ]/i.test(value)) return value;
    const separator = value.indexOf("|");
    if (separator >= 0 && lang === "uk") return value.slice(separator + 1);
    const key = separator < 0 ? value : value.slice(0, separator);
    return Object.hasOwn(notes, key)
      ? (school?.[key] ?? key)
      : (dict?.[key] ?? school?.[key] ?? key);
  }
  return { lang, text, notes };
}
