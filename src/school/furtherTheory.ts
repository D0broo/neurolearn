import type { Language } from "../i18n/language";

// Reading ID → short derivations and examples, with printed page numbers.
type Section = {
  page: number;
  title: Record<Language, string>;
  math: string[];
};
export const furtherTheory: Partial<Record<number, Section[]>> = {
  "3": [
    {
      page: 9,
      title: {
        ru: "Стандартный вид числа",
        uk: "Стандартний вигляд числа",
        en: "Scientific notation",
        de: "Wissenschaftliche Schreibweise",
      },
      math: [
        "x=m\\cdot 10^n,\\quad 1\\le |m|<10,\\quad n\\in\\mathbb Z",
        "0.00042=4.2\\cdot10^{-4}",
      ],
    },
  ],
  "7": [
    {
      page: 8,
      title: {
        ru: "Как убрать период дроби",
        uk: "Як позбутися періоду дробу",
        en: "Eliminating repeating digits",
        de: "Periodische Dezimalzahlen",
      },
      math: [
        "x=0.\\overline{27},\\quad 100x=27.\\overline{27}",
        "100x-x=27\\ \\Rightarrow\\ x=\\frac{27}{99}=\\frac3{11}",
      ],
    },
  ],
  "10": [
    {
      page: 20,
      title: {
        ru: "Простые и сложные проценты",
        uk: "Прості та складні відсотки",
        en: "Simple and compound interest",
        de: "Einfache Zinsen und Zinseszinsen",
      },
      math: [
        "S_n=S_0\\left(1+\\frac{np}{100}\\right)",
        "S_n=S_0\\left(1+\\frac{p}{100}\\right)^n",
      ],
    },
  ],
  "22": [
    {
      page: 4,
      title: {
        ru: "Разложение на простые множители",
        uk: "Розклад на прості множники",
        en: "Prime factorization",
        de: "Primfaktorzerlegung",
      },
      math: [
        "18=2\\cdot3^2,\\quad 30=2\\cdot3\\cdot5",
        "\\gcd(18,30)=2\\cdot3=6",
        "\\operatorname{lcm}(18,30)=2\\cdot3^2\\cdot5=90",
      ],
    },
  ],
  "29": [
    {
      page: 4,
      title: {
        ru: "Вложенность числовых множеств",
        uk: "Вкладеність числових множин",
        en: "How number sets fit together",
        de: "Zahlbereiche",
      },
      math: [
        "\\mathbb N\\subsetneq\\mathbb Z\\subsetneq\\mathbb Q\\subsetneq\\mathbb R",
        "\\mathbb Q=\\left\\{\\frac pq:p,q\\in\\mathbb Z,\\ q\\ne0\\right\\},\\quad\\sqrt 2\\notin\\mathbb Q",
      ],
    },
  ],
  "40": [
    {
      page: 32,
      title: {
        ru: "Степень после приведения подобных слагаемых",
        uk: "Степінь після зведення подібних доданків",
        en: "Degree after collecting like terms",
        de: "Grad nach dem Zusammenfassen",
      },
      math: ["\\deg(3x^2y^3)=2+3=5", "\\deg(2x^4-x+3-2x^4)=\\deg(3-x)=1"],
    },
  ],
  "41": [
    {
      page: 33,
      title: {
        ru: "Бином Ньютона и треугольник Паскаля",
        uk: "Біном Ньютона і трикутник Паскаля",
        en: "Binomial theorem and Pascal’s triangle",
        de: "Binomischer Lehrsatz und Pascalsches Dreieck",
      },
      math: [
        "(a+b)^n=\\sum_{k=0}^n\\binom nk a^{n-k}b^k",
        "\\binom nk=\\binom{n-1}{k-1}+\\binom{n-1}k,\\quad 0<k<n",
        "(a+b)^4=a^4+4a^3b+6a^2b^2+4ab^3+b^4",
      ],
    },
  ],
  "42": [
    {
      page: 33,
      title: {
        ru: "Выделение полного квадрата",
        uk: "Виділення повного квадрата",
        en: "Completing the square",
        de: "Quadratische Ergänzung",
      },
      math: [
        "x^2+px+q=\\left(x+\\frac p2\\right)^2+q-\\frac{p^2}4",
        "x^2-6x+8=(x-3)^2-1=(x-4)(x-2)",
      ],
    },
  ],
  "46": [
    {
      page: 255,
      title: {
        ru: "Чётность, нечётность и периодичность",
        uk: "Парність, непарність і періодичність",
        en: "Even, odd and periodic functions",
        de: "Gerade, ungerade und periodische Funktionen",
      },
      math: [
        "f(-x)=f(x),\\quad (-x)^2=x^2",
        "f(-x)=-f(x),\\quad (-x)^3=-x^3",
        "f(x+T)=f(x),\\quad T>0,\\quad \\sin(x+2\\pi)=\\sin x",
      ],
    },
  ],
  "47": [
    {
      page: 255,
      title: {
        ru: "Пересечения прямой с осями",
        uk: "Перетини прямої з осями",
        en: "Axis intercepts of a line",
        de: "Achsenschnittpunkte einer Geraden",
      },
      math: [
        "y=kx+b,\\quad k\\ne0",
        "x=0\\Rightarrow y=b,\\qquad y=0\\Rightarrow x=-\\frac bk",
      ],
    },
  ],
  "48": [
    {
      page: 226,
      title: {
        ru: "Графическое решение и проверка точки пересечения",
        uk: "Графічний розв’язок і перевірка точки перетину",
        en: "Graphical solution and checking the intersection",
        de: "Grafische Lösung und Prüfung des Schnittpunkts",
      },
      math: [
        "\\begin{cases}2x-y=4\\\\x+y=5\\end{cases}\\iff \\begin{cases}y=2x-4\\\\ y=5-x\\end{cases}",
        "2x-4=5-x\\Rightarrow x=3,\\qquad y=2",
        "2\\cdot3-2=4,\\qquad 3+2=5",
      ],
    },
  ],
  "52": [
    {
      page: 374,
      title: {
        ru: "Периметр и полупериметр",
        uk: "Периметр і півпериметр",
        en: "Perimeter and semiperimeter",
        de: "Umfang und halber Umfang",
      },
      math: ["P=a+b+c,\\qquad p=\\frac{P}{2}"],
    },
  ],
  "60": [
    {
      page: 121,
      title: {
        ru: "Почему нужно сохранить ограничения",
        uk: "Чому треба зберегти обмеження",
        en: "Why exclusions matter",
        de: "Warum man ausgeschlossene Werte festhält",
      },
      math: [
        "\\frac{x^2-1}{x-1}=2,\\qquad x\\ne1",
        "x+1=2\\ \\Rightarrow\\ x=1\\ \\Rightarrow\\ S=\\varnothing",
      ],
    },
  ],
  "61": [
    {
      page: 43,
      title: {
        ru: "Умножение, деление и степень дроби",
        uk: "Множення, ділення та степінь дробу",
        en: "Multiplication, division and powers of fractions",
        de: "Brüche multiplizieren, dividieren und potenzieren",
      },
      math: [
        "\\frac AB\\cdot\\frac CD=\\frac{AC}{BD},\\quad BD\\ne0",
        "\\frac AB:\\frac CD=\\frac{AD}{BC},\\quad BCD\\ne0",
        "\\left(\\frac AB\\right)^n=\\frac{A^n}{B^n},\\quad B\\ne0,\\ n=1,2,\\ldots",
      ],
    },
  ],
  "64": [
    {
      page: 53,
      title: {
        ru: "Корни чётной и нечётной степени",
        uk: "Корені парного і непарного степеня",
        en: "Even and odd roots",
        de: "Gerade und ungerade Wurzelexponenten",
      },
      math: [
        "\\sqrt[2n]{x^{2n}}=|x|,\\qquad \\sqrt[2n+1]{x^{2n+1}}=x,\\quad n=1,2,\\ldots",
        "\\sqrt[4]{(-3)^4}=3,\\quad \\sqrt[3]{-27}=-3",
      ],
    },
  ],
  "65": [
    {
      page: 54,
      title: {
        ru: "Внесение отрицательного множителя под корень",
        uk: "Внесення від’ємного множника під корінь",
        en: "Moving a negative factor under a radical",
        de: "Negative Faktoren und Wurzeln",
      },
      math: [
        "a\\sqrt b=-\\sqrt{a^2b},\\quad a<0,\\ b\\ge0",
        "-3\\sqrt2=-\\sqrt{18}",
      ],
    },
    {
      page: 55,
      title: {
        ru: "Как избавиться от корня в знаменателе",
        uk: "Як позбутися кореня в знаменнику",
        en: "Rationalizing the denominator",
        de: "Den Nenner rational machen",
      },
      math: [
        "t=\\sqrt[3]2,\\qquad(t-1)(t^2+t+1)=t^3-1=1",
        "\\frac{1}{\\sqrt[3]2-1}=\\sqrt[3]4+\\sqrt[3]2+1",
      ],
    },
  ],
  "66": [
    {
      page: 93,
      title: {
        ru: "Откуда берётся дискриминант",
        uk: "Звідки береться дискримінант",
        en: "Deriving the discriminant",
        de: "Herleitung der Diskriminante",
      },
      math: [
        "ax^2+bx+c=0,\\quad a\\ne0",
        "4a^2x^2+4abx+b^2=b^2-4ac",
        "(2ax+b)^2=D",
      ],
    },
  ],
  "68": [
    {
      page: 94,
      title: {
        ru: "Замена в биквадратном уравнении",
        uk: "Заміна в біквадратному рівнянні",
        en: "Substitution in a biquadratic equation",
        de: "Substitution in einer biquadratischen Gleichung",
      },
      math: [
        "ax^4+bx^2+c=0,\\quad a\\ne0",
        "t=x^2\\ge0,\\quad at^2+bt+c=0,\\quad x=\\pm\\sqrt t",
      ],
    },
  ],
  "72": [
    {
      page: 377,
      title: {
        ru: "Две стороны и угол между ними",
        uk: "Дві сторони й кут між ними",
        en: "Two sides and the included angle",
        de: "Zwei Seiten und der eingeschlossene Winkel",
      },
      math: [
        "\\frac{AB}{A'B'}=\\frac{AC}{A'C'},\\ \\angle A=\\angle A'\\Rightarrow\\triangle ABC\\sim\\triangle A'B'C'",
      ],
    },
  ],
  "74": [
    {
      page: 392,
      title: {
        ru: "Катет напротив угла 30°",
        uk: "Катет проти кута 30°",
        en: "Leg opposite a 30° angle",
        de: "Gegenkathete zum 30°-Winkel",
      },
      math: [
        "\\angle C=90^\\circ\\ \\Rightarrow\\ \\left(\\angle A=30^\\circ\\iff BC=\\tfrac12 AB\\right)",
      ],
    },
  ],
  "76": [
    {
      page: 375,
      title: {
        ru: "Высота, медиана и биссектриса из вершины A",
        uk: "Висота, медіана й бісектриса з вершини A",
        en: "Altitude, median and angle bisector from A",
        de: "Höhe, Seitenhalbierende und Winkelhalbierende von A",
      },
      math: [
        "h_a=\\frac{2S}a,\\quad\\frac1{h_a}+\\frac1{h_b}+\\frac1{h_c}=\\frac1r",
        "m_a=\\frac12\\sqrt{2b^2+2c^2-a^2}",
        "\\ell_a=\\frac{2bc\\cos(A/2)}{b+c}",
      ],
    },
  ],
  "79": [
    {
      page: 110,
      title: {
        ru: "Как кратность корня влияет на знак",
        uk: "Як кратність кореня впливає на знак",
        en: "How root multiplicity affects the sign",
        de: "Vielfachheit und Vorzeichenwechsel",
      },
      math: [
        "x\\ne a,\\quad k=1,2,\\ldots",
        "(x-a)^{2k}>0,\\quad\\operatorname{sgn}\\left((x-a)^{2k+1}\\right)=\\operatorname{sgn}(x-a)",
      ],
    },
  ],
  "81": [
    {
      page: 280,
      title: {
        ru: "Как меняются координаты точки графика",
        uk: "Як змінюються координати точки графіка",
        en: "How a point on the graph moves",
        de: "Wie sich ein Punkt des Graphen bewegt",
      },
      math: [
        "g(x)=a f(b(x-h))+k,\\quad b\\ne0",
        "(u,f(u))\\mapsto\\left(h+\\frac ub,\\ k+af(u)\\right)",
      ],
    },
  ],
  "87": [
    {
      page: 348,
      title: {
        ru: "Вариационный ряд, частоты и мода",
        uk: "Варіаційний ряд, частоти і мода",
        en: "Ordered sample, frequencies and mode",
        de: "Geordnete Stichprobe, Häufigkeiten und Modalwert",
      },
      math: [
        "N=\\sum_i n_i,\\quad p_i=\\frac{n_i}N,\\quad\\sum_i p_i=1",
        "\\begin{array}{c|rrrrrrr}x_i&5&6&7&8&9&10&11\\\\\\hline n_i&3&5&2&4&3&2&1\\end{array}",
        "N=20,\\quad \\operatorname{Mo}=6,\\quad \\operatorname{Me}=\\frac{7+8}{2}=7.5",
      ],
    },
    {
      page: 349,
      title: {
        ru: "Размах, дисперсия и стандартное отклонение",
        uk: "Розмах, дисперсія та стандартне відхилення",
        en: "Range, variance and standard deviation",
        de: "Spannweite, Varianz und Standardabweichung",
      },
      math: [
        "R=x_{\\max}-x_{\\min}",
        "d_i=x_i-\\bar x,\\quad \\bar x=\\frac1N\\sum_{i=1}^{N}x_i",
        "D=\\frac1N\\sum_{i=1}^{N}d_i^2,\\qquad \\sigma=\\sqrt{D}",
      ],
    },
  ],
  "90": [
    {
      page: 536,
      title: {
        ru: "Коллинеарность ненулевых векторов",
        uk: "Колінеарність ненульових векторів",
        en: "Collinearity of nonzero vectors",
        de: "Kollinearität von Vektoren ungleich null",
      },
      math: ["u\\parallel v\\iff u_xv_y-u_yv_x=0\\iff u=\\lambda v"],
    },
  ],
  "94": [
    {
      page: 446,
      title: {
        ru: "Площадь кругового сегмента, угол в радианах",
        uk: "Площа кругового сегмента, кут у радіанах",
        en: "Circular segment area, angle in radians",
        de: "Fläche eines Kreissegments im Bogenmaß",
      },
      math: [
        "S=\\frac{R^2}2(\\theta-\\sin\\theta),\\qquad 0\\le\\theta\\le2\\pi",
      ],
    },
  ],
  "95": [
    {
      page: 547,
      title: {
        ru: "Параллельный перенос",
        uk: "Паралельне перенесення",
        en: "Translation",
        de: "Verschiebung",
      },
      math: [
        "(x,y)\\mapsto(x+a,y+b),\\quad\\overrightarrow{AA'}=(a,b),\\quad A'B'=AB",
      ],
    },
  ],
  "98": [
    {
      page: 257,
      title: {
        ru: "Области определения и значений взаимно обратных функций",
        uk: "Області визначення і значень взаємно обернених функцій",
        en: "Domains and ranges of inverse functions",
        de: "Definitions- und Wertemengen von Umkehrfunktionen",
      },
      math: [
        "a>0,\\quad a\\ne1",
        "a^x:\\mathbb R\\to(0,\\infty),\\qquad \\log_a x:(0,\\infty)\\to\\mathbb R",
        "\\log_a(a^x)=x,\\qquad a^{\\log_a y}=y,\\quad y>0",
      ],
    },
  ],
  "99": [
    {
      page: 282,
      title: {
        ru: "Модуль значения и модуль аргумента",
        uk: "Модуль значення і модуль аргументу",
        en: "Absolute value of the output or the input",
        de: "Betrag des Funktionswerts oder des Arguments",
      },
      math: [
        "|f(x)|=\\begin{cases}f(x)& f(x)\\ge0\\\\-f(x)& f(x)<0\\end{cases}",
        "f(|x|)=\\begin{cases}f(x)&x\\ge0\\\\f(-x)&x<0\\end{cases}",
      ],
    },
  ],
  "100": [
    {
      page: 145,
      title: {
        ru: "Корни нечётной степени",
        uk: "Корені непарного степеня",
        en: "Odd roots",
        de: "Wurzeln ungerader Ordnung",
      },
      math: [
        "\\sqrt[2n+1]{f(x)}=g(x)\\iff f(x)=g(x)^{2n+1},\\quad n=1,2,\\ldots",
      ],
    },
  ],
  "101": [
    {
      page: 154,
      title: {
        ru: "Когда корень строго больше правой части",
        uk: "Коли корінь строго більший за праву частину",
        en: "When a square root exceeds the right side",
        de: "Wann die Wurzel größer als die rechte Seite ist",
      },
      math: ["\\sqrt f>g\\iff (f\\ge0\\land g<0)\\lor(g\\ge0\\land f>g^2)"],
    },
  ],
  "103": [
    {
      page: 203,
      title: {
        ru: "Введение вспомогательного угла",
        uk: "Введення допоміжного кута",
        en: "Using an auxiliary angle",
        de: "Hilfswinkel",
      },
      math: [
        "R=\\sqrt{a^2+b^2}>0,\\quad\\cos\\varphi=\\frac aR,\\quad\\sin\\varphi=\\frac bR",
        "a\\sin x+b\\cos x=c\\iff \\sin(x+\\varphi)=\\frac cR,\\quad |c|\\le R",
      ],
    },
    {
      page: 204,
      title: {
        ru: "Перед делением проверьте нули косинуса",
        uk: "Перед діленням перевірте нулі косинуса",
        en: "Check where cosine vanishes before dividing",
        de: "Vor der Division die Nullstellen des Kosinus prüfen",
      },
      math: [
        "a\\sin^2 x+b\\sin x\\cos x+c\\cos^2 x=0",
        "\\cos x=0\\ \\Rightarrow\\ a=0",
        "\\cos x\\ne0\\ \\Rightarrow\\ a\\tan^2 x+b\\tan x+c=0",
      ],
    },
  ],
  "106": [
    {
      page: 297,
      title: {
        ru: "Непрерывность и производная в точке",
        uk: "Неперервність і похідна в точці",
        en: "Continuity and differentiability at a point",
        de: "Stetigkeit und Ableitung an einer Stelle",
      },
      math: [
        "\\lim_{x\\to x_0} f(x)=f(x_0)",
        "f'(x_0)=\\lim_{h\\to0}\\frac{f(x_0+h)-f(x_0)}h",
      ],
    },
  ],
  "108": [
    {
      page: 312,
      title: {
        ru: "Сравните значения на концах отрезка и в критических точках",
        uk: "Порівняйте значення на кінцях відрізка та в критичних точках",
        en: "Compare values at endpoints and critical points",
        de: "Randwerte und Werte an kritischen Stellen vergleichen",
      },
      math: [
        "f(x)=x^2,\\quad x\\in[-1,2],\\quad f'(0)=0",
        "f(-1)=1,\\quad f(0)=0,\\quad f(2)=4",
        "\\min f=0,\\qquad \\max f=4",
      ],
    },
  ],
  "114": [
    {
      page: 461,
      title: {
        ru: "Признак перпендикулярности прямой и плоскости",
        uk: "Ознака перпендикулярності прямої і площини",
        en: "Criterion for a line perpendicular to a plane",
        de: "Kriterium für eine Gerade senkrecht zu einer Ebene",
      },
      math: [
        "a,b\\subset\\alpha,\\quad a\\cap b=\\{P\\},\\quad P\\in l",
        "l\\perp a,\\ l\\perp b\\ \\Longrightarrow\\ l\\perp\\alpha",
      ],
    },
  ],
  "119": [
    {
      page: 163,
      title: {
        ru: "Переход к логарифмам",
        uk: "Перехід до логарифмів",
        en: "Taking logarithms",
        de: "Logarithmieren",
      },
      math: ["a^{f(x)}=b^{g(x)}\\iff f(x)\\ln a=g(x)\\ln b,\\quad a,b>0"],
    },
  ],
  "120": [
    {
      page: 172,
      title: {
        ru: "Замена сохраняет только положительные значения",
        uk: "Заміна зберігає лише додатні значення",
        en: "Keep only positive values after substitution",
        de: "Nur positive Werte der Ersatzvariablen zulassen",
      },
      math: [
        "9^x-12\\cdot3^x+27<0,\\quad t=3^x>0",
        "(t-3)(t-9)<0\\iff 3<t<9",
        "3<3^x<9\\iff 1<x<2",
      ],
    },
    {
      page: 173,
      title: {
        ru: "Если основание зависит от переменной",
        uk: "Якщо основа залежить від змінної",
        en: "When the base depends on the variable",
        de: "Variable Basis einer Potenz",
      },
      math: [
        "b^f>1,\\quad b=b(x)>0,\\quad f=f(x)",
        "\\iff (0<b<1\\land f<0)\\lor (b>1\\land f>0)",
      ],
    },
  ],
  "122": [
    {
      page: 66,
      title: {
        ru: "Условия и частные случаи логарифма",
        uk: "Умови та окремі випадки логарифма",
        en: "Logarithm restrictions and special cases",
        de: "Bedingungen und Sonderfälle des Logarithmus",
      },
      math: [
        "a>0,\\quad a\\ne1,\\quad x>0,\\quad y>0",
        "\\lg x=\\log_{10}x,\\qquad\\ln x=\\log_e x",
        "\\log_a(u^{2n})=2n\\log_a|u|,\\quad u\\ne0,\\quad n=1,2,\\ldots",
      ],
    },
  ],
  "123": [
    {
      page: 180,
      title: {
        ru: "Переменное основание",
        uk: "Змінна основа",
        en: "Variable base",
        de: "Variable Basis",
      },
      math: [
        "\\log_{h(x)} f(x)=\\log_{h(x)} g(x)",
        "\\iff f(x)=g(x)>0,\\quad h(x)>0,\\quad h(x)\\ne1",
      ],
    },
    {
      page: 181,
      title: {
        ru: "Квадратное уравнение относительно логарифма",
        uk: "Квадратне рівняння відносно логарифма",
        en: "A quadratic equation in a logarithm",
        de: "Quadratische Gleichung im Logarithmus",
      },
      math: [
        "(\\log_5 x)^2-5\\log_5 x+6=0,\\quad x>0",
        "t=\\log_5 x,\\quad(t-2)(t-3)=0",
        "x\\in\\left\\{5^2,5^3\\right\\}=\\{25,125\\}",
      ],
    },
  ],
  "124": [
    {
      page: 192,
      title: {
        ru: "При основании меньше единицы знак меняется",
        uk: "Якщо основа менша за одиницю, знак змінюється",
        en: "A base between zero and one reverses the order",
        de: "Bei einer Basis zwischen null und eins kehrt sich die Ordnung um",
      },
      math: [
        "\\log_h f>\\log_h g,\\quad h=h(x),\\ f=f(x),\\ g=g(x)",
        "\\iff (h>1\\land f>g>0)\\lor(0<h<1\\land 0<f<g)",
      ],
    },
  ],
  "125": [
    {
      page: 321,
      title: {
        ru: "Замена переменной и интегрирование по частям",
        uk: "Заміна змінної та інтегрування частинами",
        en: "Substitution and integration by parts",
        de: "Substitution und partielle Integration",
      },
      math: [
        "F'=f\\ \\Rightarrow\\ \\int f(g(x))g'(x)\\,dx=F(g(x))+C",
        "\\int\\sin(3x)\\,dx=-\\frac13\\cos(3x)+C",
        "\\int u\\,dv=uv-\\int v\\,du",
        "\\int x\\sin x\\,dx=-x\\cos x+\\sin x+C",
      ],
    },
  ],
  "126": [
    {
      page: 322,
      title: {
        ru: "Линейность и замена пределов интегрирования",
        uk: "Лінійність і заміна меж інтегрування",
        en: "Linearity and changing the bounds",
        de: "Linearität und Anpassung der Integrationsgrenzen",
      },
      math: [
        "\\int_a^b(cf+dg)\\,dx=c\\int_a^b f\\,dx+d\\int_a^b g\\,dx",
        "\\int_a^b f(g(x))g'(x)\\,dx=\\int_{g(a)}^{g(b)}f(t)\\,dt",
        "\\int_0^{\\pi/2}\\cos(3x)\\,dx=\\frac13\\int_0^{3\\pi/2}\\cos t\\,dt=-\\frac13",
      ],
    },
  ],
  "127": [
    {
      page: 322,
      title: {
        ru: "Объём тела вращения вокруг оси x",
        uk: "Об’єм тіла обертання навколо осі x",
        en: "Volume of revolution about the x-axis",
        de: "Rotationsvolumen um die x-Achse",
      },
      math: ["S(x)=\\pi f(x)^2,\\quad V=\\pi\\int_a^b f(x)^2\\,dx,\\quad a<b"],
    },
  ],
  "128": [
    {
      page: 335,
      title: {
        ru: "Как не посчитать общие элементы дважды",
        uk: "Як не порахувати спільні елементи двічі",
        en: "Avoiding double counting",
        de: "Doppelzählungen vermeiden",
      },
      math: [
        "|A\\cup B|=|A|+|B|-|A\\cap B|",
        "A\\cap B=\\varnothing\\Rightarrow |A\\cup B|=|A|+|B|",
      ],
    },
  ],
  "129": [
    {
      page: 336,
      title: {
        ru: "Сравнение выборок с учётом порядка и без него",
        uk: "Порівняння вибірок з урахуванням порядку й без нього",
        en: "Ordered versus unordered selections",
        de: "Geordnete und ungeordnete Auswahl",
      },
      math: [
        "A_n^k=k!\\binom nk,\\quad 0\\le k\\le n",
        "A_5^2=5\\cdot4=20,\\qquad\\binom52=\\frac{20}{2!}=10",
      ],
    },
  ],
  "130": [
    {
      page: 348,
      title: {
        ru: "Ровно k успехов в n независимых испытаниях с одинаковой вероятностью p",
        uk: "Рівно k успіхів у n незалежних випробуваннях з однаковою ймовірністю p",
        en: "Exactly k successes in n independent trials with the same probability p",
        de: "Genau k Erfolge bei n unabhängigen Versuchen mit gleicher Erfolgswahrscheinlichkeit p",
      },
      math: ["0<p<1,\\quad k=0,\\ldots,n", "P(X=k)=\\binom nk p^k(1-p)^{n-k}"],
    },
  ],
  "134": [
    {
      page: 489,
      title: {
        ru: "Правильная усечённая пирамида",
        uk: "Правильна зрізана піраміда",
        en: "Regular pyramid frustum",
        de: "Regelmäßiger Pyramidenstumpf",
      },
      math: [
        "S_{\\rm lat}=\\frac{P_1+P_2}{2}\\ell,\\quad S_{\\rm total}=S_{\\rm lat}+S_1+S_2",
        "V=\\frac h3\\left(S_1+\\sqrt{S_1S_2}+S_2\\right)",
      ],
    },
  ],
  "135": [
    {
      page: 499,
      title: {
        ru: "Осевое сечение цилиндра",
        uk: "Осьовий переріз циліндра",
        en: "Axial section of a cylinder",
        de: "Achsenschnitt eines Zylinders",
      },
      math: ["S=2Rh,\\qquad d=\\sqrt{4R^2+h^2}"],
    },
  ],
  "136": [
    {
      page: 508,
      title: {
        ru: "Усечённый конус",
        uk: "Зрізаний конус",
        en: "Conical frustum",
        de: "Kegelstumpf",
      },
      math: [
        "\\ell^2=h^2+(R-r)^2,\\quad 0<r<R",
        "S_{\\rm lat}=\\pi(R+r)\\ell",
        "S_{\\rm total}=\\pi(R+r)\\ell+\\pi(R^2+r^2)",
      ],
    },
  ],
  "137": [
    {
      page: 517,
      title: {
        ru: "Площадь сферической шапочки высоты h",
        uk: "Площа сферичної шапки висоти h",
        en: "Area of a spherical cap of height h",
        de: "Fläche einer Kugelkalotte der Höhe h",
      },
      math: ["S=2\\pi Rh,\\quad 0<h\\le 2R", "h=R\\Rightarrow S=2\\pi R^2"],
    },
  ],
  "138": [
    {
      page: 517,
      title: {
        ru: "Объёмы шарового сегмента и сектора",
        uk: "Об’єми кульового сегмента і сектора",
        en: "Volumes of a spherical cap and sector",
        de: "Volumen von Kugelabschnitt und Kugelsektor",
      },
      math: [
        "V_{\\rm cap}=\\frac{\\pi h^2}3(3R-h),\\qquad 0<h\\le2R",
        "V_{\\rm sector}=\\frac23\\pi R^2h",
      ],
    },
  ],
  "139": [
    {
      page: 517,
      title: {
        ru: "Расстояние от центра до секущей или касательной плоскости",
        uk: "Відстань від центра до січної або дотичної площини",
        en: "Distance from the center to a cutting or tangent plane",
        de: "Abstand vom Mittelpunkt zur Schnitt- oder Tangentialebene",
      },
      math: [
        "d>R\\Rightarrow B\\cap\\alpha=\\varnothing",
        "d=R\\Rightarrow B\\cap\\alpha=\\{T\\}",
        "0\\le d<R\\Rightarrow r=\\sqrt{R^2-d^2}>0",
      ],
    },
  ],
};
