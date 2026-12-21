// Printed page numbers. The answer scans are stored in printed order (552–572).
const starts = [
  4, 20, 31, 42, 53, 66, 77, 93, 109, 121, 133, 144, 154, 162, 171, 180, 191,
  202, 216, 226, 240, 254, 280, 297, 311, 321, 335, 347, 362, 374, 392, 401,
  409, 439, 445, 460, 474, 488, 499, 508, 517, 524, 535, 547,
];
const answers = [
  1, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 5, 6, 6, 6, 7, 7, 7, 8, 8, 9, 9, 10, 11, 11,
  12, 12, 13, 14, 14, 14, 15, 15, 16, 17, 17, 17, 18, 18, 19, 19, 20, 20, 21,
];
// A representative exercise set inside each chapter. Numbers and keys are printed in the scans.
const practicePages = [
  12, 25, 37, 47, 59, 71, 85, 101, 115, 127, 138, 149, 158, 166, 175, 185, 196,
  208, 222, 233, 247, 267, 288, 304, 316, 328, 341, 354, 368, 383, 396, 405,
  424, 442, 452, 467, 481, 493, 503, 512, 520, 529, 541, 549,
];
const taskNumbers = [
  6, 28, 5, 18, 20, 24, 20, 17, 20, 6, 13, 8, 10, 4, 1, 5, 8, 5, 16, 25, 32, 60,
  22, 25, 12, 30, 26, 18, 20, 35, 16, 15, 86, 15, 30, 17, 40, 24, 23, 21, 16,
  35, 28, 8,
];
const headings = [
  "Числа, делимость и действия",
  "Пропорции, проценты и текстовые задачи",
  "Целые рациональные выражения",
  "Дробно-рациональные выражения",
  "Иррациональные выражения",
  "Показательные и логарифмические выражения",
  "Тригонометрические выражения",
  "Целые уравнения",
  "Целые неравенства",
  "Рациональные уравнения",
  "Рациональные неравенства",
  "Иррациональные уравнения",
  "Иррациональные неравенства",
  "Показательные уравнения",
  "Показательные неравенства",
  "Логарифмические уравнения",
  "Логарифмические неравенства",
  "Тригонометрические уравнения",
  "Тригонометрические неравенства",
  "Системы уравнений",
  "Числовые последовательности",
  "Функции и их свойства",
  "Преобразования графиков",
  "Производная и её смысл",
  "Применение производной",
  "Первообразная и интеграл",
  "Комбинаторика",
  "Вероятность и статистика",
  "Фигуры на плоскости",
  "Треугольник",
  "Прямоугольный треугольник",
  "Равнобедренный треугольник",
  "Четырёхугольники",
  "Многоугольники",
  "Окружность и круг",
  "Прямые и плоскости",
  "Призма",
  "Пирамида",
  "Цилиндр",
  "Конус",
  "Сфера и шар",
  "Координаты",
  "Векторы",
  "Движения и подобие",
];
export const schoolOffsets = {
  schoolAlgebra: 3,
  schoolGeometry: 361,
  schoolAnswers: 551,
};
export type SchoolBook = keyof typeof schoolOffsets;
export const schoolBookIds = Object.keys(schoolOffsets) as SchoolBook[];
export function chapterInfo(chapter: number) {
  const book: SchoolBook = chapter <= 28 ? "schoolAlgebra" : "schoolGeometry";
  const printed = starts[chapter - 1];
  return {
    book,
    printed,
    task: chapter + "." + taskNumbers[chapter - 1],
    practice: practicePages[chapter - 1],
    page: printed - schoolOffsets[book],
    title: headings[chapter - 1],
    keyPage: answers[chapter - 1],
  };
}
const chapters = starts.map((_, i) => chapterInfo(i + 1));
export const schoolBooks = {
  schoolAlgebra: {
    title: "Алгебра и начала анализа",
    pages: 358,
    chapters: chapters.slice(0, 28),
  },
  schoolGeometry: {
    title: "Геометрия",
    pages: 190,
    chapters: chapters.slice(28),
  },
  schoolAnswers: {
    title: "Ответы к заданиям",
    pages: 21,
    chapters: Array.from({ length: 21 }, (_, i) => ({
      page: i + 1,
      printed: 552 + i,
      title:
        answers
          .flatMap((p, k) => (p === i + 1 ? [String(k + 1)] : []))
          .join(" · ") || "…",
    })),
  },
};
export function schoolVolume(id: SchoolBook, page: number) {
  const prefix = {
    schoolAlgebra: "a",
    schoolGeometry: "g",
    schoolAnswers: "k",
  }[id];
  return {
    url:
      "/sources/school/" + prefix + "-" + Math.floor((page - 1) / 24) + ".pdf",
    index: 1 + ((page - 1) % 24),
  };
}
