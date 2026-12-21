import type { Unit } from "./course";
const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1));

// Grade 5
const grade5: Unit[][] = [
  [
    {
      chapter: 1,
      title: "Порядок действий",
      rule: "Скобки задают первый шаг. После них выполняй умножение и деление слева направо, затем сложение и вычитание.",
      identity: String.raw`a+b\cdot(c+d)=a+(b\cdot(c+d))`,
      note: "Без скобок умножение выполняется раньше сложения.",
      goal: "Найди значение",
      variant: (n) => ({
        problem: String.raw`5+3(${n} + 2)`,
        steps: [String.raw`5+3\cdot${n + 2}`, String.raw`5+${3 * (n + 2)}`],
        answer: String.raw`${11 + 3 * n}`,
        diagram: { kind: "sum", values: [5, 3 * (n + 2)] },
      }),
    },
    {
      chapter: 1,
      title: "Деление с остатком",
      rule: "Частное показывает число полных групп. Остаток показывает, сколько предметов осталось вне групп.",
      identity: String.raw`a=bq+r,\quad b>0,\quad 0\le r<b`,
      note: "Если остаток не меньше делителя, можно собрать ещё одну группу.",
      goal: "Найди частное и остаток",
      variant: (n) => ({
        problem: String.raw`${5 * n + (n % 4) + 1}:5`,
        steps: [
          String.raw`5\cdot ${n}=${5 * n}`,
          String.raw`${5 * n + (n % 4) + 1}-${5 * n}=${(n % 4) + 1}`,
        ],
        answer: String.raw`q=${n},\ r=${(n % 4) + 1}`,
        diagram: { kind: "sum", values: [5 * n, (n % 4) + 1] },
      }),
    },
    {
      chapter: 1,
      title: "Сравнение и округление",
      rule: "При сравнении натуральных чисел сначала сравни количество цифр, затем цифры слева направо до первого различия.",
      identity: String.raw`a<b,\quad b<c\Rightarrow a<c`,
      note: "При округлении до десятков увеличь число десятков на единицу, если цифра единиц не меньше пяти.",
      goal: "Сравни числа и округли меньшее до десятков",
      variant: (n) => ({
        problem: String.raw`4${n},\quad 54`,
        steps: [String.raw`40+${n}<54`, String.raw`4${n}=4\cdot10+${n}`],
        answer: String.raw`4${n}\approx${n < 5 ? 40 : 50}`,
        diagram: { kind: "segment", values: [40, 50, 40 + n] },
      }),
    },
  ],
  [
    {
      chapter: 1,
      title: "Доли целого",
      rule: "Знаменатель показывает, на сколько равных частей разделили целое. Числитель указывает, сколько частей взяли.",
      identity: String.raw`\frac ab N=(N:b)a,\quad b\ne0`,
      note: "Доли сравнивают относительно одного и того же целого.",
      goal: "Найди указанную часть числа",
      variant: (n) => ({
        problem: String.raw`\frac{${n}}{10}\cdot 40`,
        steps: [String.raw`40:10=4`, String.raw`4\cdot ${n}`],
        answer: String.raw`${4 * n}`,
        diagram: { kind: "fraction", values: [n, 10] },
      }),
    },
    {
      chapter: 1,
      title: "Сложение дробей",
      rule: "Доли с одинаковыми знаменателями имеют один размер. При сложении меняется только их количество.",
      identity: String.raw`\frac ac+\frac bc=\frac{a+b}c`,
      note: "Знаменатель не складывай. Он обозначает размер одной доли.",
      goal: "Сложи дроби",
      variant: (n) => ({
        problem: String.raw`\frac{${n}}{11}+\frac1{11}`,
        steps: [String.raw`\frac{${n}+1}{11}`, String.raw`${n}+1=${n + 1}`],
        answer: String.raw`\frac{${n + 1}}{11}`,
        diagram: { kind: "fraction", values: [n + 1, 11] },
      }),
    },
    {
      chapter: 1,
      title: "Смешанные числа",
      rule: "Неправильная дробь может содержать несколько целых. Раздели числитель на знаменатель, чтобы узнать количество целых и оставшихся долей.",
      identity: String.raw`\frac{bq+r}b=q+\frac rb,\quad 0\le r<b`,
      note: "Остаток должен быть меньше знаменателя.",
      goal: "Выдели целую часть",
      variant: (n) => ({
        problem: String.raw`\frac{${10 + n}}{10}`,
        steps: [
          String.raw`${10 + n}=10+${n}`,
          String.raw`\frac{10}{10}+\frac{${n}}{10}`,
        ],
        answer: String.raw`1\frac{${n}}{10}`,
        diagram: { kind: "sum", values: [10, n] },
      }),
    },
  ],
  [
    {
      chapter: 1,
      title: "Десятые и сотые",
      rule: "Запиши числа так, чтобы запятые оказались друг под другом. Справа после запятой можно дописать нули.",
      identity: String.raw`0.1=0.10=\frac{10}{100}`,
      note: "Десять сотых составляют одну десятую.",
      goal: "Найди значение",
      variant: (n) => ({
        problem: String.raw`0.${n}+0.07`,
        steps: [String.raw`0.${n}0+0.07`, String.raw`\frac{${10 * n}+7}{100}`],
        answer: String.raw`0.${n}7`,
        diagram: { kind: "fraction", values: [10 * n + 7, 100] },
      }),
    },
    {
      chapter: 1,
      title: "Умножение десятичных дробей",
      rule: "Умножь целые числа без запятых. Отдели справа столько знаков, сколько их было после запятых у обоих множителей вместе.",
      identity: String.raw`\frac{a}{10}\frac{b}{10}=\frac{ab}{100}`,
      note: "Если цифр не хватает, допиши слева нули.",
      goal: "Найди значение",
      variant: (n) => ({
        problem: String.raw`0.${n}\cdot 0.4`,
        steps: [
          String.raw`\frac{${n}\cdot4}{100}`,
          String.raw`\frac{${4 * n}}{100}`,
        ],
        answer: String.raw`${(4 * n) / 100}`,
        diagram: { kind: "fraction", values: [4 * n, 100] },
      }),
    },
    {
      chapter: 1,
      title: "Деление десятичных дробей",
      rule: "Умножь делимое и делитель на одну степень десяти так, чтобы делитель стал целым. Частное останется тем же.",
      identity: String.raw`a:b=(10a):(10b),\quad b\ne0`,
      note: "Переноси запятую в обоих числах на равное количество знаков.",
      goal: "Найди значение",
      variant: (n) => ({
        problem: String.raw`${n / 5}:0.2`,
        steps: [String.raw`${n / 5}\cdot10=${2 * n}`, String.raw`${2 * n}:2`],
        answer: String.raw`${n}`,
        diagram: { kind: "line", values: [0.2, 0, n] },
      }),
    },
  ],
  [
    {
      chapter: 2,
      title: "Процент от числа",
      rule: "Процент означает одну сотую часть величины. Сначала найди стоимость одной такой части, затем умножь её на число процентов.",
      identity: String.raw`p\%\cdot N=\frac{pN}{100}`,
      note: "За сто процентов принимается исходная величина.",
      goal: "Вычисли размер скидки",
      variant: (n) => ({
        problem: String.raw`N=200,\ p=${n}0\%`,
        steps: [String.raw`200:100=2`, String.raw`2\cdot ${n}0`],
        answer: String.raw`${20 * n}`,
        diagram: { kind: "fraction", values: [10 * n, 100] },
      }),
    },
    {
      chapter: 2,
      title: "Число по его проценту",
      rule: "Если известна стоимость нескольких процентов, раздели её на их количество. Так получится один процент целого.",
      identity: String.raw`p\%\cdot x=a\Rightarrow x=\frac{100a}{p},\quad p>0`,
      note: "Часть и целое должны быть выражены в одинаковых единицах.",
      goal: "Восстанови исходную цену",
      variant: (n) => ({
        problem: String.raw`25\%\cdot x=${5 * n}`,
        steps: [String.raw`x/4=${5 * n}`, String.raw`x=4\cdot${5 * n}`],
        answer: String.raw`x=${20 * n}`,
        diagram: { kind: "sum", values: [5 * n, 15 * n] },
      }),
    },
    {
      chapter: 1,
      title: "Среднее арифметическое",
      rule: "Если перераспределить общую величину поровну, каждому достанется среднее арифметическое.",
      identity: String.raw`m=(a+b+c)/3`,
      note: "Среднее лежит между наименьшим и наибольшим значениями ряда.",
      goal: "Найди среднее трёх чисел",
      variant: (n) => ({
        problem: String.raw`${n},\ ${n + 2},\ ${n + 4}`,
        steps: [
          String.raw`${n}+${n + 2}+${n + 4}=${3 * n + 6}`,
          String.raw`m=${3 * n + 6}:3`,
        ],
        answer: String.raw`m=${n + 2}`,
        diagram: { kind: "bars", values: [n, n + 2, n + 4] },
      }),
    },
  ],
  [
    {
      chapter: 29,
      title: "Длина отрезка",
      rule: "Луч имеет начало и продолжается в одну сторону. Две отмеченные на нём точки ограничивают отрезок.",
      identity: String.raw`AB=|b-a|`,
      note: "Расстояние не зависит от порядка точек.",
      goal: "Найди расстояние между точками",
      variant: (n) => ({
        problem: String.raw`A(2),\ B(${n + 2})`,
        steps: [String.raw`AB=|${n + 2}-2|`, String.raw`AB=|${n}|`],
        answer: String.raw`AB=${n}`,
        diagram: { kind: "segment", values: [2, n + 2] },
      }),
    },
    {
      chapter: 29,
      title: "Середина отрезка",
      rule: "Середина делит отрезок пополам. Чтобы получить её координату, пройди от левого конца половину длины.",
      identity: String.raw`m=\frac{a+b}{2}`,
      note: "Половина длины совпадает с координатой середины только при левом конце в нуле на положительном луче.",
      goal: "Найди координату середины",
      variant: (n) => ({
        problem: String.raw`A(1),\ B(${2 * n + 1})`,
        steps: [String.raw`AB=${2 * n + 1}-1=${2 * n}`, String.raw`m=1+${n}`],
        answer: String.raw`m=${n + 1}`,
        diagram: { kind: "segment", values: [1, 2 * n + 1, n + 1] },
      }),
    },
  ],
  [
    {
      chapter: 29,
      title: "Части прямого угла",
      rule: "Два луча с общим началом образуют угол. Луч внутри прямого угла делит его на части с суммой девяносто градусов.",
      identity: String.raw`\alpha+\beta=90^\circ`,
      note: "Размер угла зависит от поворота луча, а не от его длины.",
      goal: "Найди вторую часть прямого угла",
      variant: (n) => ({
        problem: String.raw`\alpha=${8 * n}^\circ`,
        steps: [
          String.raw`\beta=90^\circ-\alpha`,
          String.raw`\beta=(90-${8 * n})^\circ`,
        ],
        answer: String.raw`\beta=${90 - 8 * n}^\circ`,
        diagram: { kind: "angle", values: [8 * n, 90] },
      }),
    },
    {
      chapter: 29,
      title: "Биссектриса угла",
      rule: "Луч из вершины, который делит угол на две равные части, называют биссектрисой.",
      identity: String.raw`\beta=\frac{\alpha}{2}`,
      note: "Обе части должны иметь общую вершину и равные градусные меры.",
      goal: "Найди половину угла",
      variant: (n) => ({
        problem: String.raw`\alpha=${18 * n}^\circ`,
        steps: [
          String.raw`2\beta=${18 * n}^\circ`,
          String.raw`\beta=${18 * n}^\circ:2`,
        ],
        answer: String.raw`\beta=${9 * n}^\circ`,
        diagram: { kind: "angle", values: [9 * n, 18 * n] },
      }),
    },
  ],
  [
    {
      chapter: 33,
      title: "Периметр прямоугольника",
      rule: "Периметр равен длине всей границы. В прямоугольнике каждая пара противоположных сторон имеет одинаковую длину.",
      identity: String.raw`P=2(a+b)`,
      note: "Запиши все стороны в одной единице длины.",
      goal: "Найди периметр",
      variant: (n) => ({
        problem: String.raw`a=${n},\ b=4`,
        steps: [String.raw`P=${n}+4+${n}+4`, String.raw`P=2\cdot${n + 4}`],
        answer: String.raw`P=${2 * (n + 4)}`,
        diagram: { kind: "rect", values: [n, 4] },
      }),
    },
    {
      chapter: 34,
      title: "Правильный многоугольник",
      rule: "В правильном многоугольнике равны все стороны и все углы. Сумму длин сторон можно заменить умножением.",
      identity: String.raw`P=m\cdot a`,
      note: "Количество вершин равно количеству сторон.",
      goal: "Найди периметр",
      variant: (n) => ({
        problem: String.raw`m=${n + 1},\ a=3`,
        steps: [
          String.raw`P=\underbrace{3+\ldots+3}_{${n + 1}}`,
          String.raw`P=${n + 1}\cdot3`,
        ],
        answer: String.raw`P=${3 * (n + 1)}`,
        diagram: { kind: "polygon", values: [n + 1, 3] },
      }),
    },
  ],
  [
    {
      chapter: 33,
      title: "Площадь прямоугольника",
      rule: "Разбей прямоугольник на ряды единичных квадратов. Количество квадратов в ряду умножь на число рядов.",
      identity: String.raw`S=ab`,
      note: "Площадь измеряют в квадратных единицах.",
      goal: "Вычисли площадь",
      variant: (n) => ({
        problem: String.raw`a=${n},\ b=5`,
        steps: [
          String.raw`S=\underbrace{${n}+\ldots+${n}}_5`,
          String.raw`S=${n}\cdot 5`,
        ],
        answer: String.raw`S=${5 * n}`,
        diagram: { kind: "rect", values: [n, 5] },
      }),
    },
    {
      chapter: 37,
      title: "Объём прямоугольной коробки",
      rule: "Слой единичных кубиков покрывает дно. Число одинаковых слоёв равно высоте в тех же единицах.",
      identity: String.raw`V=abc`,
      note: "Для объёма нужны три измерения, а результат записывают в кубических единицах.",
      goal: "Вычисли объём",
      variant: (n) => ({
        problem: String.raw`a=${n},\ b=2,\ c=3`,
        steps: [
          String.raw`S=${n}\cdot 2=${2 * n}`,
          String.raw`V=${2 * n}\cdot 3`,
        ],
        answer: String.raw`V=${6 * n}`,
        diagram: { kind: "box", values: [n, 2, 3] },
      }),
    },
  ],
];

// Grade 6
const grade6: Unit[][] = [
  [
    {
      chapter: 1,
      title: "Признаки делимости",
      rule: "Число делится на три, если сумма его цифр делится на три. Каждая десятка даёт тот же остаток, что единица.",
      identity: String.raw`10=3\cdot3+1`,
      note: "Для проверки делимости на девять проверяй сумму цифр по модулю девять.",
      goal: "Найди остаток от деления на три",
      variant: (n) => ({
        problem: String.raw`${100 * n + 24}:3`,
        steps: [
          String.raw`${n}+2+4=${n + 6}`,
          String.raw`${n + 6}=3\cdot${Math.floor(n / 3) + 2}+${n % 3}`,
        ],
        answer: String.raw`r=${n % 3}`,
        diagram: { kind: "sum", values: [3 * (Math.floor(n / 3) + 2), n % 3] },
      }),
    },
    {
      chapter: 1,
      title: "Общий делитель и общее кратное",
      rule: "Наибольший общий делитель позволяет разделить два запаса на одинаковые наборы. Наименьшее общее кратное задаёт первый общий момент двух циклов.",
      identity: String.raw`\gcd(a,b)\cdot\operatorname{lcm}(a,b)=ab,\quad a,b\in\mathbb N_{>0}`,
      note: "Выдели общий множитель и проверь, что оставшиеся числа взаимно просты.",
      goal: "Найди наибольший общий делитель и наименьшее общее кратное",
      variant: (n) => ({
        problem: String.raw`a=${2 * n},\ b=${3 * n}`,
        steps: [
          String.raw`a=2\cdot${n},\ b=3\cdot${n}`,
          String.raw`\gcd(a,b)=${n},\quad ab/${n}=6\cdot${n}`,
        ],
        answer: String.raw`\gcd(a,b)=${n},\ \operatorname{lcm}(a,b)=${6 * n}`,
        diagram: { kind: "sum", values: [2 * n, 3 * n] },
      }),
    },
  ],
  [
    {
      chapter: 1,
      title: "Общий знаменатель",
      rule: "Умножай числитель и знаменатель на одно ненулевое число. Так получишь равную дробь с долями нужного размера.",
      identity: String.raw`\frac ab+\frac cd=\frac{ad+bc}{bd}`,
      note: "Сначала проверь, делится ли больший знаменатель на меньший.",
      goal: "Сложи дроби",
      variant: (n) => ({
        problem: String.raw`\frac1{${n}}+\frac1{${2 * n}}`,
        steps: [
          String.raw`\frac2{${2 * n}}+\frac1{${2 * n}}`,
          String.raw`\frac{2+1}{${2 * n}}`,
        ],
        answer: String.raw`\frac3{${2 * n}}`,
        diagram: { kind: "fraction", values: [3, 2 * n] },
      }),
    },
    {
      chapter: 1,
      title: "Умножение и деление дробей",
      rule: "Для умножения дробей перемножь отдельно числители и знаменатели. Для деления умножь на обратную дробь.",
      identity: String.raw`\frac ab:\frac cd=\frac{ad}{bc},\quad bcd\ne0`,
      note: "Делитель должен отличаться от нуля.",
      goal: "Найди значение",
      variant: (n) => ({
        problem: String.raw`\frac{${n}}{20}:\frac12`,
        steps: [
          String.raw`\frac{${n}}{20}\cdot2`,
          String.raw`\frac{${2 * n}}{20}`,
        ],
        answer: String.raw`\frac{${n}}{10}`,
        diagram: { kind: "fraction", values: [n, 10] },
      }),
    },
    {
      chapter: 1,
      title: "Вычитание обыкновенных дробей",
      rule: "Выбери общий знаменатель. Перепиши каждую дробь в одинаковых долях и вычти числители.",
      identity: String.raw`\frac ac-\frac bc=\frac{a-b}c`,
      note: "При вычитании из единицы представь её дробью с равными числителем и знаменателем.",
      goal: "Вычти дроби",
      variant: (n) => ({
        problem: String.raw`1-\frac{${n}}{10}`,
        steps: [
          String.raw`\frac{10}{10}-\frac{${n}}{10}`,
          String.raw`\frac{10-${n}}{10}`,
        ],
        answer: String.raw`\frac{${10 - n}}{10}`,
        diagram: { kind: "fraction", values: [10 - n, 10] },
      }),
    },
  ],
  [
    {
      chapter: 2,
      title: "Основное свойство пропорции",
      rule: "Равенство отношений можно умножить на произведение знаменателей. Получится равенство произведений крайних и средних членов.",
      identity: String.raw`\frac ab=\frac cd\iff ad=bc,\ bd\ne0`,
      note: "Сохраняй одинаковый порядок величин в двух отношениях.",
      goal: "Реши уравнение",
      variant: (n) => ({
        problem: String.raw`\frac{x}{12}=\frac{${n}}{3}`,
        steps: [String.raw`3x=12\cdot ${n}`, String.raw`x=${12 * n}:3`],
        answer: String.raw`x=${4 * n}`,
        diagram: { kind: "line", values: [n / 3, 0, 12] },
      }),
    },
    {
      chapter: 2,
      title: "Скорость и время",
      rule: "При постоянной скорости путь прямо пропорционален времени. При фиксированном пути время обратно пропорционально скорости.",
      identity: String.raw`s=vt,\quad t=s/v\ (v>0)`,
      note: "Если скорость дана в километрах в час, время получишь в часах.",
      goal: "Найди время движения",
      variant: (n) => ({
        problem: String.raw`s=${60 * n},\ v=60`,
        steps: [String.raw`60t=${60 * n}`, String.raw`t=${60 * n}:60`],
        answer: String.raw`t=${n}`,
        diagram: { kind: "line", values: [60, 0, n] },
      }),
    },
    {
      chapter: 2,
      title: "Обратная пропорциональность",
      rule: "При неизменном объёме работы число одинаково производительных работников и время выполнения обратно пропорциональны.",
      identity: String.raw`x_1t_1=x_2t_2`,
      note: "Произведение величин сохраняется, если производительность каждого работника не меняется.",
      goal: "Найди время выполнения той же работы второй бригадой",
      variant: (n) => ({
        problem: String.raw`x_1=3,\ t_1=${2 * n},\ x_2=6`,
        steps: [String.raw`6t_2=3\cdot${2 * n}`, String.raw`t_2=${6 * n}/6`],
        answer: String.raw`t_2=${n}`,
        diagram: { kind: "inverse", values: [6 * n, 6] },
      }),
    },
  ],
  [
    {
      chapter: 1,
      title: "Числа разных знаков",
      rule: "Модуль числа равен расстоянию до нуля. При сложении чисел разных знаков сравни модули и вычти меньший из большего.",
      identity: String.raw`(-a)+b=b-a`,
      note: "Знак результата зависит от числа с большим модулем. Равные модули дают ноль.",
      goal: "Найди значение",
      variant: (n) => ({
        problem: String.raw`-5+${n}`,
        steps: [String.raw`${n}-5`, String.raw`|${n}-5|=${Math.abs(n - 5)}`],
        answer: String.raw`${n - 5}`,
        diagram: { kind: "segment", values: [-5, n - 5] },
      }),
    },
    {
      chapter: 8,
      title: "Раскрытие скобок",
      rule: "Умножь на внешний множитель каждый член суммы. Чтобы сохранить равенство, дели обе части уравнения на одно ненулевое число.",
      identity: String.raw`a(x-b)=ax-ab`,
      note: "Знак минус перед скобками меняет знак каждого слагаемого.",
      goal: "Реши уравнение",
      variant: (n) => ({
        problem: String.raw`2(x-3)=${2 * n}`,
        steps: [String.raw`2x-6=${2 * n}`, String.raw`2x=${2 * n + 6}`],
        answer: String.raw`x=${n + 3}`,
        diagram: { kind: "line", values: [2, -6, n + 3] },
      }),
    },
    {
      chapter: 1,
      title: "Умножение чисел со знаком",
      rule: "При умножении двух чисел с разными знаками получается отрицательное число. У двух отрицательных множителей произведение положительно.",
      identity: String.raw`(-a)(-b)=ab,\quad(-a)b=-ab`,
      note: "Определи знак до вычисления модуля произведения.",
      goal: "Найди значение",
      variant: (n) => ({
        problem: String.raw`(-${n})\cdot(-3)`,
        steps: [String.raw`(-1)(-1)=1`, String.raw`${n}\cdot3`],
        answer: String.raw`${3 * n}`,
        diagram: { kind: "line", values: [-3, 0, -n] },
      }),
    },
  ],
  [
    {
      chapter: 1,
      title: "От карты к местности",
      rule: "Масштаб показывает соотношение длины на карте и длины на местности в одних единицах.",
      identity: String.raw`1:m,\quad L=m\ell`,
      note: "Переводи сантиметры в метры после умножения на знаменатель масштаба.",
      goal: "Найди длину на местности в сантиметрах",
      variant: (n) => ({
        problem: String.raw`1:200,\ \ell=${n}\,\mathrm{cm}`,
        steps: [String.raw`L=200\ell`, String.raw`L=200\cdot${n}`],
        answer: String.raw`L=${200 * n}`,
        diagram: { kind: "line", values: [200, 0, n] },
      }),
    },
    {
      chapter: 44,
      title: "Масштаб площади",
      rule: "При увеличении плана ширина и высота растут в одинаковое число раз. Площадь растёт в квадрат этого числа раз.",
      identity: String.raw`S'=k^2 S`,
      note: "Масштаб длины и масштаб площади различны.",
      goal: "Найди площадь увеличенного прямоугольника",
      variant: (n) => ({
        problem: String.raw`a=2,\ b=1,\ k=${n}`,
        steps: [
          String.raw`a'=${2 * n},\ b'=${n}`,
          String.raw`S'=${2 * n}\cdot${n}`,
        ],
        answer: String.raw`S'=${2 * n * n}`,
        diagram: { kind: "rect", values: [2 * n, n] },
      }),
    },
  ],
  [
    {
      chapter: 35,
      title: "Длина окружности",
      rule: "Окружность состоит из точек на одинаковом расстоянии от центра. Диаметр проходит через центр и равен двум радиусам.",
      identity: String.raw`d=2r,\quad C=\pi d`,
      note: "Оставь число пи в ответе, чтобы не потерять точность.",
      goal: "Вычисли длину окружности",
      variant: (n) => ({
        problem: String.raw`r=${n}`,
        steps: [
          String.raw`d=2\cdot${n}=${2 * n}`,
          String.raw`C=\pi\cdot${2 * n}`,
        ],
        answer: String.raw`C=${2 * n}\pi`,
        diagram: { kind: "circle", values: [n, 360] },
      }),
    },
    {
      chapter: 35,
      title: "Площадь круга",
      rule: "Круг включает границу и все точки внутри. Площадь пропорциональна квадрату радиуса.",
      identity: String.raw`S=\pi r^2`,
      note: "Если дан диаметр, сначала раздели его пополам.",
      goal: "Вычисли площадь круга",
      variant: (n) => ({
        problem: String.raw`d=${2 * n}`,
        steps: [String.raw`r=${2 * n}:2=${n}`, String.raw`S=\pi\cdot${n}^2`],
        answer: String.raw`S=${n * n}\pi`,
        diagram: { kind: "circle", values: [n, 360] },
      }),
    },
  ],
  [
    {
      chapter: 42,
      title: "Координаты точки",
      rule: "Первое число определяет смещение по горизонтали, второе по вертикали. Отрицательные координаты задают движение влево или вниз.",
      identity: String.raw`P=(x,y)`,
      note: "Знаки координат помогают определить четверть. Точка на оси не принадлежит ни одной четверти.",
      goal: "Найди точку после перемещения",
      variant: (n) => ({
        problem: String.raw`A(-2,1),\ \Delta=(${n},-3)`,
        steps: [String.raw`x=-2+${n}=${n - 2}`, String.raw`y=1-3=-2`],
        answer: String.raw`B(${n - 2},-2)`,
        diagram: { kind: "vector", values: [-2, 1, n - 2, -2] },
      }),
    },
    {
      chapter: 42,
      title: "Расстояние по горизонтали",
      rule: "На горизонтальной прямой у точек одинаковые вторые координаты. Длину отрезка даёт модуль разности первых координат.",
      identity: String.raw`y_A=y_B,\quad AB=|x_B-x_A|`,
      note: "Для вертикального отрезка используй вторые координаты.",
      goal: "Найди расстояние между точками",
      variant: (n) => ({
        problem: String.raw`A(-3,2),\ B(${n},2)`,
        steps: [String.raw`AB=|${n}-(-3)|`, String.raw`AB=|${n}+3|`],
        answer: String.raw`AB=${n + 3}`,
        diagram: { kind: "vector", values: [-3, 2, n, 2] },
      }),
    },
  ],
  [
    {
      chapter: 29,
      title: "Перпендикулярные прямые",
      rule: "Две пересекающиеся прямые перпендикулярны, если образуют прямой угол. При этом все четыре угла прямые.",
      identity: String.raw`a\perp b\Rightarrow\alpha=90^\circ`,
      note: "Сумма углов вокруг одной точки равна полному обороту.",
      goal: "Найди неизвестный угол внутри прямого угла",
      variant: (n) => ({
        problem: String.raw`\alpha=${7 * n}^\circ,\ \alpha+\beta=90^\circ`,
        steps: [
          String.raw`\beta=90^\circ-\alpha`,
          String.raw`\beta=(90-${7 * n})^\circ`,
        ],
        answer: String.raw`\beta=${90 - 7 * n}^\circ`,
        diagram: { kind: "angle", values: [7 * n, 90] },
      }),
    },
    {
      chapter: 29,
      title: "Параллельные прямые",
      rule: "Через точку вне прямой проходит ровно одна прямая, параллельная данной. Горизонтальные прямые имеют постоянную высоту.",
      identity: String.raw`y=a,\ y=b,\ a\ne b`,
      note: "Расстояние между параллельными прямыми измеряют по перпендикуляру.",
      goal: "Найди расстояние между прямыми",
      variant: (n) => ({
        problem: String.raw`y=1,\quad y=${n + 1}`,
        steps: [String.raw`d=|${n + 1}-1|`, String.raw`d=|${n}|`],
        answer: String.raw`d=${n}`,
        diagram: { kind: "parallel", values: [1, n + 1] },
      }),
    },
  ],
];

// Grade 7
const grade7: Unit[][] = [
  [
    {
      chapter: 3,
      title: "Одночлены и многочлены",
      rule: "Подобные слагаемые имеют одинаковую буквенную часть. При сложении складывай коэффициенты, а степени оставляй прежними.",
      identity: String.raw`ax^2+bx^2=(a+b)x^2`,
      note: "Члены с разными степенями одной переменной не являются подобными.",
      goal: "Упрости выражение",
      variant: (n) => ({
        problem: String.raw`${n}x^2+3x+x^2`,
        steps: [String.raw`(${n} +1)x^2+3x`, String.raw`${n}+1=${n + 1}`],
        answer: String.raw`${n + 1}x^2+3x`,
        diagram: { kind: "poly", values: [n + 1, 3, 0] },
      }),
    },
    {
      chapter: 3,
      title: "Формулы сокращённого умножения",
      rule: "Умножая два одинаковых двучлена, получаем два одинаковых смешанных произведения. В произведении суммы и разности они сокращаются.",
      identity: String.raw`(a+b)^2=a^2+2ab+b^2,\quad (a-b)(a+b)=a^2-b^2`,
      note: "При возведении суммы в квадрат не пропусти удвоенное произведение.",
      goal: "Раскрой скобки",
      variant: (n) => ({
        problem: String.raw`(x+${n})^2`,
        steps: [
          String.raw`(x+${n})(x+${n})`,
          String.raw`x^2+${n}x+${n}x+${n}^2`,
        ],
        answer: String.raw`x^2+${2 * n}x+${n * n}`,
        diagram: { kind: "poly", values: [1, 2 * n, n * n] },
      }),
    },
    {
      chapter: 3,
      title: "Разложение на множители",
      rule: "Найди общий множитель всех слагаемых. Вынеси его за скобки и раздели на него каждое слагаемое.",
      identity: String.raw`ab+ac=a(b+c)`,
      note: "Проверь результат обратным действием, раскрыв скобки.",
      goal: "Разложи на множители",
      variant: (n) => ({
        problem: String.raw`${n}x^2+${3 * n}x`,
        steps: [String.raw`${n}x\cdot x+${n}x\cdot 3`, String.raw`${n}x(x+3)`],
        answer: String.raw`${n}x(x+3)`,
        diagram: { kind: "poly", values: [n, 3 * n, 0] },
      }),
    },
  ],
  [
    {
      chapter: 8,
      title: "Перенос слагаемых",
      rule: "Вычитай одно и то же число из обеих частей уравнения. Получив произведение, раздели обе части на коэффициент при неизвестной.",
      identity: String.raw`ax+b=c\Rightarrow x=(c-b)/a,\ a\ne0`,
      note: "Подстановка найденного значения должна дать верное равенство.",
      goal: "Реши уравнение",
      variant: (n) => ({
        problem: String.raw`3x+4=${3 * n + 4}`,
        steps: [String.raw`3x=${3 * n + 4}-4`, String.raw`x=${3 * n}:3`],
        answer: String.raw`x=${n}`,
        diagram: { kind: "line", values: [3, 4, n] },
      }),
    },
    {
      chapter: 8,
      title: "Задача о покупке",
      rule: "Обозначь неизвестную цену буквой. Стоимость нескольких одинаковых предметов равна цене одного, умноженной на количество.",
      identity: String.raw`C=px+b`,
      note: "Фиксированную плату за доставку прибавляй один раз ко всей покупке.",
      goal: "Найди цену одного товара с учётом отдельной платы за доставку",
      variant: (n) => ({
        problem: String.raw`${n}x+5=${7 * n + 5}`,
        steps: [String.raw`${n}x=${7 * n + 5}-5`, String.raw`x=${7 * n}:${n}`],
        answer: String.raw`x=7`,
        diagram: { kind: "line", values: [n, 5, 7] },
      }),
    },
    {
      chapter: 8,
      title: "Уравнения с неизвестной в обеих частях",
      rule: "Собери слагаемые с переменной в одной части, вычитая одно выражение из обеих частей. Числовые слагаемые собери в другой части.",
      identity: String.raw`ax+b=cx+d\Rightarrow(a-c)x=d-b`,
      note: "Если коэффициент при неизвестной обнулился, проверь, получилось ли тождество или противоречие.",
      goal: "Реши уравнение",
      variant: (n) => ({
        problem: String.raw`3x+1=x+${2 * n + 1}`,
        steps: [String.raw`2x+1=${2 * n + 1}`, String.raw`2x=${2 * n}`],
        answer: String.raw`x=${n}`,
        diagram: { kind: "lines", values: [3, 1, 1, 2 * n + 1, n] },
      }),
    },
  ],
  [
    {
      chapter: 22,
      title: "Аргумент и значение функции",
      rule: "Функция ставит каждому допустимому аргументу в соответствие ровно одно значение. Координаты точки графика удовлетворяют её формуле.",
      identity: String.raw`y=kx+b`,
      note: "Сначала умножь аргумент на коэффициент, затем прибавь свободный член.",
      goal: "Найди значение функции",
      variant: (n) => ({
        problem: String.raw`f(x)=2x-3,\ x=${n}`,
        steps: [
          String.raw`f(${n})=2\cdot${n}-3`,
          String.raw`f(${n})=${2 * n}-3`,
        ],
        answer: String.raw`f(${n})=${2 * n - 3}`,
        diagram: { kind: "line", values: [2, -3, n] },
      }),
    },
    {
      chapter: 22,
      title: "Нуль функции",
      rule: "График пересекает горизонтальную ось в точке с нулевой второй координатой. Подставь ноль вместо значения функции.",
      identity: String.raw`kx+b=0\Rightarrow x=-b/k,\ k\ne0`,
      note: "Не путай нуль функции со значением функции в нуле.",
      goal: "Найди точку пересечения с горизонтальной осью",
      variant: (n) => ({
        problem: String.raw`y=2x-${2 * n}`,
        steps: [String.raw`2x-${2 * n}=0`, String.raw`x=${2 * n}/2`],
        answer: String.raw`(${n},0)`,
        diagram: { kind: "line", values: [2, -2 * n, n] },
      }),
    },
  ],
  [
    {
      chapter: 20,
      title: "Метод подстановки",
      rule: "Вырази одну переменную через другую и подставь в оставшееся уравнение. Графически решение соответствует общей точке прямых.",
      identity: String.raw`y=f(x),\ y=g(x)\Rightarrow f(x)=g(x)`,
      note: "После нахождения первой координаты восстанови вторую.",
      goal: "Реши систему уравнений",
      variant: (n) => ({
        problem: String.raw`y=x+1,\quad x+y=${2 * n + 1}`,
        steps: [
          String.raw`x+x+1=${2 * n + 1}`,
          String.raw`2x=${2 * n},\quad y=${n}+1`,
        ],
        answer: String.raw`(${n},${n + 1})`,
        diagram: { kind: "lines", values: [1, 1, -1, 2 * n + 1, n] },
      }),
    },
    {
      chapter: 20,
      title: "Метод сложения",
      rule: "Если коэффициенты при одной переменной противоположны, сложи уравнения почленно. Эта переменная исчезнет.",
      identity: String.raw`(x+y)+(x-y)=2x`,
      note: "Проверь полученную пару в обоих исходных уравнениях.",
      goal: "Реши систему уравнений",
      variant: (n) => ({
        problem: String.raw`x+y=${n + 2},\quad x-y=${n - 2}`,
        steps: [
          String.raw`2x=${2 * n}`,
          String.raw`x=${n},\quad y=${n + 2}-${n}`,
        ],
        answer: String.raw`(${n},2)`,
        diagram: { kind: "lines", values: [-1, n + 2, 1, 2 - n, n] },
      }),
    },
  ],
  [
    {
      chapter: 29,
      title: "Смежные и вертикальные углы",
      rule: "Смежные углы вместе образуют развёрнутый угол. Вертикальные углы равны, поскольку у них есть общий смежный угол.",
      identity: String.raw`\alpha+\beta=180^\circ`,
      note: "Общая сторона есть у смежных углов. У вертикальных углов стороны образуют пары противоположных лучей.",
      goal: "Найди смежный угол",
      variant: (n) => ({
        problem: String.raw`\alpha=${n}0^\circ`,
        steps: [
          String.raw`\beta=180^\circ-\alpha`,
          String.raw`\beta=(180-${n}0)^\circ`,
        ],
        answer: String.raw`\beta=${180 - 10 * n}^\circ`,
        diagram: { kind: "angle", values: [n * 10, 180] },
      }),
    },
    {
      chapter: 29,
      title: "Параллельные прямые и секущая",
      rule: "При пересечении параллельных прямых секущей накрест лежащие углы равны. Внутренние односторонние углы в сумме дают развёрнутый угол.",
      identity: String.raw`\alpha+\beta=180^\circ`,
      note: "Перед применением свойства убедись, что прямые параллельны.",
      goal: "Найди второй внутренний односторонний угол",
      variant: (n) => ({
        problem: String.raw`\alpha=${11 * n}^\circ`,
        steps: [
          String.raw`\beta=180^\circ-\alpha`,
          String.raw`\beta=(180-${11 * n})^\circ`,
        ],
        answer: String.raw`\beta=${180 - 11 * n}^\circ`,
        diagram: { kind: "transversal", values: [n * 11] },
      }),
    },
  ],
  [
    {
      chapter: 30,
      title: "Сумма углов треугольника",
      rule: "Проведи через вершину прямую, параллельную противоположной стороне. Три угла треугольника составят на ней развёрнутый угол.",
      identity: String.raw`A+B+C=180^\circ`,
      note: "Любой угол невырожденного треугольника строго больше нуля.",
      goal: "Найди третий угол",
      variant: (n) => ({
        problem: String.raw`A=60^\circ,\ B=${9 * n}^\circ`,
        steps: [
          String.raw`A+B=${60 + 9 * n}^\circ`,
          String.raw`C=180^\circ-${60 + 9 * n}^\circ`,
        ],
        answer: String.raw`C=${120 - 9 * n}^\circ`,
        diagram: { kind: "angles", values: [60, n * 9] },
      }),
    },
    {
      chapter: 32,
      title: "Равнобедренный треугольник",
      rule: "У равнобедренного треугольника две боковые стороны равны. Углы при основании тоже равны.",
      identity: String.raw`2\alpha+\gamma=180^\circ`,
      note: "Сначала определи угол между равными сторонами.",
      goal: "Найди угол при основании",
      variant: (n) => ({
        problem: String.raw`\gamma=${12 * n}^\circ`,
        steps: [
          String.raw`2\alpha=180^\circ-${12 * n}^\circ`,
          String.raw`\alpha=${180 - 12 * n}^\circ/2`,
        ],
        answer: String.raw`\alpha=${90 - 6 * n}^\circ`,
        diagram: { kind: "angles", values: [90 - 6 * n, 90 - 6 * n] },
      }),
    },
    {
      chapter: 30,
      title: "Неравенство треугольника",
      rule: "Любая сторона треугольника строго меньше суммы остальных сторон. Это ограничивает возможные длины третьей стороны сверху и снизу.",
      identity: String.raw`|a-b|<c<a+b`,
      note: "При равенстве три точки лежат на одной прямой.",
      goal: "Найди все допустимые длины третьей стороны",
      variant: (n) => ({
        problem: String.raw`a=${n},\quad b=${n + 1}`,
        steps: [String.raw`c<${n}+${n + 1}`, String.raw`c>${n + 1}-${n}`],
        answer: String.raw`1<c<${2 * n + 1}`,
        diagram: { kind: "interval", values: [1, 2 * n + 1] },
      }),
    },
  ],
  [
    {
      chapter: 30,
      title: "Равенство по двум сторонам и углу",
      rule: "Две стороны и угол между ними однозначно задают треугольник с точностью до движения. Совмести вершины равных углов, затем соответствующие стороны.",
      identity: String.raw`AB=DE,\ AC=DF,\ \angle A=\angle D\Rightarrow\triangle ABC\cong\triangle DEF`,
      note: "В этом признаке важен именно угол между заданными сторонами.",
      goal: "Найди периметр треугольника DEF",
      variant: (n) => ({
        problem: String.raw`AB=DE=${3 * n},\ AC=DF=${4 * n},\ A=D=90^\circ,\ BC=${5 * n}`,
        steps: [
          String.raw`EF=BC=${5 * n}`,
          String.raw`P=${3 * n}+${4 * n}+${5 * n}`,
        ],
        answer: String.raw`P=${12 * n}`,
        diagram: { kind: "twins", values: [3 * n, 4 * n] },
      }),
    },
    {
      chapter: 30,
      title: "Другие признаки равенства",
      rule: "Треугольники равны по трём сторонам или по стороне и двум прилежащим углам. Порядок букв показывает соответствующие вершины.",
      identity: String.raw`\triangle ABC\cong\triangle DEF\Rightarrow\angle C=\angle F`,
      note: "Равенство одних только углов гарантирует подобие, но не равенство.",
      goal: "Найди угол при третьей вершине второго треугольника",
      variant: (n) => ({
        problem: String.raw`AB=DE,\ A=D=90^\circ,\ B=E=${8 * n}^\circ`,
        steps: [String.raw`C=90^\circ-${8 * n}^\circ`, String.raw`F=C`],
        answer: String.raw`F=${90 - 8 * n}^\circ`,
        diagram: { kind: "angles", values: [90, 8 * n] },
      }),
    },
  ],
  [
    {
      chapter: 35,
      title: "Касательная и радиус",
      rule: "Касательная имеет с окружностью одну общую точку. Радиус, проведённый в эту точку, перпендикулярен касательной.",
      identity: String.raw`OT\perp AT,\quad \angle OAT+ \angle AOT=90^\circ`,
      note: "Прямой угол находится в точке касания.",
      goal: "Найди угол AOT, если AT касается окружности в точке T",
      variant: (n) => ({
        problem: String.raw`\angle OAT=${8 * n}^\circ`,
        steps: [
          String.raw`\angle OTA=90^\circ`,
          String.raw`\angle AOT=90^\circ-${8 * n}^\circ`,
        ],
        answer: String.raw`\angle AOT=${90 - 8 * n}^\circ`,
        diagram: { kind: "tangent", values: [8 * n] },
      }),
    },
    {
      chapter: 35,
      title: "Центральный и вписанный углы",
      rule: "Вершина центрального угла лежит в центре, а вписанного на окружности. Угол с вершиной на окружности равен половине градусной меры дуги, на которую опирается.",
      identity: String.raw`\angle ACB=\frac12\overset{\frown}{AB}`,
      note: "Выбери дугу, которая не содержит вершину вписанного угла.",
      goal: "Вычисли вписанный угол по дуге",
      variant: (n) => ({
        problem: String.raw`\overset{\frown}{AB}=${20 * n}^\circ`,
        steps: [
          String.raw`2\angle ACB=${20 * n}^\circ`,
          String.raw`\angle ACB=${20 * n}^\circ:2`,
        ],
        answer: String.raw`\angle ACB=${10 * n}^\circ`,
        diagram: { kind: "inscribed", values: [n * 20] },
      }),
    },
  ],
];

// Grade 8
const grade8: Unit[][] = [
  [
    {
      chapter: 4,
      title: "Сокращение рациональных дробей",
      rule: "Разложи числитель и знаменатель на множители. Делить обе части дроби на общий множитель можно только там, где он не равен нулю.",
      identity: String.raw`\frac{ab}{ac}=\frac bc,\quad ac\ne0`,
      note: "Ограничения исходной дроби сохраняются даже после сокращения.",
      goal: "Упрости выражение",
      variant: (n) => ({
        problem: String.raw`\frac{x^2-${n * n}}{x-${n}}`,
        steps: [
          String.raw`x\ne${n}`,
          String.raw`\frac{(x-${n})(x+${n})}{x-${n}}`,
        ],
        answer: String.raw`x+${n},\quad x\ne${n}`,
        diagram: { kind: "hole", values: [1, n, n] },
      }),
    },
    {
      chapter: 10,
      title: "Дробно-рациональные уравнения",
      rule: "Выпиши значения, обращающие знаменатель в ноль. Затем умножь равенство на общий знаменатель и реши полученное уравнение.",
      identity: String.raw`\frac a{x-b}=c\iff a=c(x-b),\ x\ne b`,
      note: "Исключи из ответа все запрещённые значения.",
      goal: "Реши уравнение",
      variant: (n) => ({
        problem: String.raw`\frac{${2 * n}}{x-1}=2`,
        steps: [String.raw`x\ne1,\quad ${2 * n}=2(x-1)`, String.raw`x-1=${n}`],
        answer: String.raw`x=${n + 1}`,
        diagram: { kind: "hyperbola", values: [2 * n, 1, n + 1] },
      }),
    },
    {
      chapter: 4,
      title: "Сложение рациональных дробей",
      rule: "Приведи выражения к общему знаменателю. Домножай каждую дробь на недостающий множитель и объединяй числители.",
      identity: String.raw`\frac ab+\frac cd=\frac{ad+bc}{bd},\quad bd\ne0`,
      note: "Сумму в числителе перед раскрытием скобок записывай целиком.",
      goal: "Упрости выражение",
      variant: (n) => ({
        problem: String.raw`\frac{${n}}x+\frac1{2x}`,
        steps: [
          String.raw`\frac{${2 * n}}{2x}+\frac1{2x}`,
          String.raw`\frac{${2 * n}+1}{2x}`,
        ],
        answer: String.raw`\frac{${2 * n + 1}}{2x},\quad x\ne0`,
        diagram: { kind: "inverse", values: [n + 0.5, 2] },
      }),
    },
  ],
  [
    {
      chapter: 3,
      title: "Свойства степеней",
      rule: "При умножении степеней с одинаковым основанием группы множителей объединяются. При делении общие множители сокращаются.",
      identity: String.raw`a^m a^n=a^{m+n},\quad a^m/a^n=a^{m-n},\ a\ne0`,
      note: "При возведении степени в степень показатели перемножают.",
      goal: "Найди значение",
      variant: (n) => ({
        problem: String.raw`2^{${n}}\cdot 2^3:2^2`,
        steps: [String.raw`2^{${n}+3-2}`, String.raw`2^{${n + 1}}`],
        answer: String.raw`${2 ** (n + 1)}`,
        diagram: { kind: "exp", values: [2, n + 1] },
      }),
    },
    {
      chapter: 3,
      title: "Отрицательный показатель",
      rule: "Чтобы сохранить правило деления степеней при меньшем показателе в числителе, введём отрицательную степень.",
      identity: String.raw`a^{-m}=\frac1{a^m},\ a\ne0`,
      note: "Минус в показателе означает переход к обратному числу.",
      goal: "Найди значение",
      variant: (n) => ({
        problem: String.raw`2^{-${n}}`,
        steps: [String.raw`1:2^${n}`, String.raw`2^${n}=${2 ** n}`],
        answer: String.raw`\frac1{${2 ** n}}`,
        diagram: { kind: "exp", values: [2, -n] },
      }),
    },
  ],
  [
    {
      chapter: 5,
      title: "Арифметический квадратный корень",
      rule: "Из двух чисел с одинаковым положительным квадратом арифметическим корнем называют неотрицательное. Для нуля корень равен нулю.",
      identity: String.raw`\sqrt{x^2}=|x|`,
      note: "Корень из отрицательного числа не определён в действительных числах.",
      goal: "Найди значение",
      variant: (n) => ({
        problem: String.raw`\sqrt{(-${n})^2}`,
        steps: [String.raw`\sqrt{${n * n}}`, String.raw`|-${n}|`],
        answer: String.raw`${n}`,
        diagram: { kind: "sqrt", values: [n * n] },
      }),
    },
    {
      chapter: 5,
      title: "Вынесение множителя из-под корня",
      rule: "Выдели под корнем полный квадрат. Корень произведения неотрицательных множителей равен произведению их корней.",
      identity: String.raw`\sqrt{a^2b}=|a|\sqrt b,\ b\ge0`,
      note: "Выбирай наибольший квадратный делитель, чтобы не повторять действие.",
      goal: "Упрости выражение",
      variant: (n) => ({
        problem: String.raw`\sqrt{${2 * n * n}}`,
        steps: [
          String.raw`\sqrt{${n * n}\cdot2}`,
          String.raw`\sqrt{${n * n}}\sqrt2`,
        ],
        answer: String.raw`${n}\sqrt2`,
        diagram: { kind: "sqrt", values: [2 * n * n] },
      }),
    },
  ],
  [
    {
      chapter: 8,
      title: "Дискриминант",
      rule: "Знак дискриминанта определяет число действительных корней квадратного уравнения. Положительное значение даёт два корня, нулевое один, отрицательное ни одного.",
      identity: String.raw`D=b^2-4ac,\quad x_{1,2}=\frac{-b\pm\sqrt D}{2a},\quad a\ne0,\ D\ge0`,
      note: "На удвоенный старший коэффициент делится весь числитель.",
      goal: "Реши уравнение",
      variant: (n) => ({
        problem: String.raw`x^2-2x-${n * n - 1}=0`,
        steps: [
          String.raw`D=4+4\cdot${n * n - 1}=${4 * n * n}`,
          String.raw`x=(2\pm${2 * n})/2`,
        ],
        answer: String.raw`x_1=${1 - n},\quad x_2=${1 + n}`,
        diagram: { kind: "poly", values: [1, -2, 1 - n * n] },
      }),
    },
    {
      chapter: 8,
      title: "Теорема Виета",
      rule: "Раскрой произведение двух линейных множителей и сравни коэффициенты. В приведённом уравнении сумма корней противоположна линейному коэффициенту.",
      identity: String.raw`x^2+px+q=0,\quad x_1+x_2=-p,\ x_1 x_2=q`,
      note: "Если старший коэффициент отличается от единицы, сначала раздели на него всё уравнение.",
      goal: "Реши уравнение",
      variant: (n) => ({
        problem: String.raw`x^2-${n + 1}x+${n}=0`,
        steps: [
          String.raw`x_1+x_2=${n + 1},\quad x_1x_2=${n}`,
          String.raw`(x-1)(x-${n})=0`,
        ],
        answer: String.raw`x_1=1,\quad x_2=${n}`,
        diagram: { kind: "poly", values: [1, -n - 1, n] },
      }),
    },
    {
      chapter: 8,
      title: "Неполное квадратное уравнение",
      rule: "Если свободный член равен нулю, вынеси переменную за скобки. Произведение равно нулю, когда хотя бы один множитель равен нулю.",
      identity: String.raw`ax^2+bx=x(ax+b)=0,\quad a\ne0`,
      note: "При делении уравнения на переменную можно потерять нулевой корень.",
      goal: "Реши уравнение",
      variant: (n) => ({
        problem: String.raw`x^2-${n}x=0`,
        steps: [String.raw`x(x-${n})=0`, String.raw`x=0\ \lor\ x-${n}=0`],
        answer: String.raw`x_1=0,\quad x_2=${n}`,
        diagram: { kind: "poly", values: [1, -n, 0] },
      }),
    },
  ],
  [
    {
      chapter: 33,
      title: "Параллелограмм и ромб",
      rule: "У параллелограмма противоположные стороны попарно параллельны и равны. У ромба дополнительно равны соседние стороны.",
      identity: String.raw`P=2(a+b)`,
      note: "Наклон боковой стороны меняет высоту, но при неизменных длинах сторон периметр сохраняется.",
      goal: "Найди периметр",
      variant: (n) => ({
        problem: String.raw`a=${n},\ b=5`,
        steps: [String.raw`P=${n}+5+${n}+5`, String.raw`P=2\cdot${n + 5}`],
        answer: String.raw`P=${2 * n + 10}`,
        diagram: { kind: "trap", values: [n, n, 4, 3] },
      }),
    },
    {
      chapter: 33,
      title: "Средняя линия трапеции",
      rule: "Отрезок между серединами боковых сторон параллелен основаниям. Его длина равна полусумме оснований.",
      identity: String.raw`m=(a+b)/2`,
      note: "В формулу входят длины параллельных сторон.",
      goal: "Найди среднюю линию",
      variant: (n) => ({
        problem: String.raw`a=${n},\ b=${n + 4}`,
        steps: [String.raw`2m=${n}+${n + 4}`, String.raw`m=${2 * n + 4}/2`],
        answer: String.raw`m=${n + 2}`,
        diagram: { kind: "trap", values: [n + 4, n, 4, 2] },
      }),
    },
    {
      chapter: 33,
      title: "Диагонали ромба",
      rule: "Диагонали ромба пересекаются под прямым углом и делят друг друга пополам. Четыре полученных прямоугольных треугольника равны.",
      identity: String.raw`S=d_1d_2/2`,
      note: "Для вычисления стороны ромба по теореме Пифагора бери половины диагоналей.",
      goal: "Вычисли площадь ромба",
      variant: (n) => ({
        problem: String.raw`d_1=${2 * n},\ d_2=6`,
        steps: [String.raw`2S=${2 * n}\cdot6`, String.raw`S=${12 * n}:2`],
        answer: String.raw`S=${6 * n}`,
        diagram: { kind: "rhombus", values: [2 * n, 6] },
      }),
    },
  ],
  [
    {
      chapter: 30,
      title: "Признаки подобия",
      rule: "Двух равных углов достаточно для подобия треугольников. Соответственные стороны пропорциональны, поэтому длину можно найти из отношения.",
      identity: String.raw`\frac{A'B'}{AB}=\frac{B'C'}{BC}=k`,
      note: "Сопоставляй стороны напротив равных углов.",
      goal: "Найди сторону B′C′ подобного треугольника",
      variant: (n) => ({
        problem: String.raw`AB=3,\ BC=4,\ A'B'=${3 * n}`,
        steps: [String.raw`k=${3 * n}/3=${n}`, String.raw`B'C'=4\cdot${n}`],
        answer: String.raw`B'C'=${4 * n}`,
        diagram: { kind: "similar", values: [n] },
      }),
    },
    {
      chapter: 44,
      title: "Площади подобных фигур",
      rule: "Каждая длина при подобии меняется в одно и то же число раз. В произведении основания и высоты коэффициент участвует дважды.",
      identity: String.raw`S'/S=k^2`,
      note: "Для восстановления масштаба извлекай положительный корень из отношения площадей.",
      goal: "Найди площадь большей фигуры",
      variant: (n) => ({
        problem: String.raw`k=${n},\ S=6`,
        steps: [String.raw`S'=6k^2`, String.raw`S'=6\cdot${n * n}`],
        answer: String.raw`S'=${6 * n * n}`,
        diagram: { kind: "similar", values: [n] },
      }),
    },
  ],
  [
    {
      chapter: 31,
      title: "Гипотенуза и катеты",
      rule: "Квадрат гипотенузы прямоугольного треугольника равен сумме квадратов катетов. Длина положительна, поэтому берём арифметический корень.",
      identity: String.raw`c=\sqrt{a^2+b^2}`,
      note: "Гипотенуза всегда лежит напротив прямого угла.",
      goal: "Найди гипотенузу",
      variant: (n) => ({
        problem: String.raw`a=${3 * n},\ b=${4 * n}`,
        steps: [
          String.raw`c^2=${9 * n * n}+${16 * n * n}`,
          String.raw`c=\sqrt{${25 * n * n}}`,
        ],
        answer: String.raw`c=${5 * n}`,
        diagram: { kind: "right", values: [3 * n, 4 * n] },
      }),
    },
    {
      chapter: 31,
      title: "Синус и косинус острого угла",
      rule: "Синус равен отношению противолежащего катета к гипотенузе. Косинус использует прилежащий катет.",
      identity: String.raw`\sin A=a/c,\quad \cos A=b/c`,
      note: "При смене острого угла катеты меняются ролями.",
      goal: "Найди противолежащий катет",
      variant: (n) => ({
        problem: String.raw`c=${5 * n},\ \sin A=3/5`,
        steps: [String.raw`a=c\sin A`, String.raw`a=${5 * n}\cdot3/5`],
        answer: String.raw`a=${3 * n}`,
        diagram: { kind: "right", values: [4 * n, 3 * n] },
      }),
    },
  ],
  [
    {
      chapter: 30,
      title: "Площадь треугольника",
      rule: "Две равные копии треугольника образуют параллелограмм. Площадь одной копии равна половине произведения основания на высоту.",
      identity: String.raw`S=ah/2`,
      note: "Высота должна быть перпендикулярна выбранному основанию.",
      goal: "Вычисли площадь",
      variant: (n) => ({
        problem: String.raw`a=${n},\ h=6`,
        steps: [String.raw`2S=${n}\cdot6`, String.raw`S=${6 * n}/2`],
        answer: String.raw`S=${3 * n}`,
        diagram: { kind: "right", values: [n, 6] },
      }),
    },
    {
      chapter: 33,
      title: "Площадь трапеции",
      rule: "Две одинаковые трапеции складываются в параллелограмм с основанием, равным сумме оснований трапеции.",
      identity: String.raw`S=(a+b)h/2`,
      note: "Можно сразу умножить среднюю линию на высоту.",
      goal: "Вычисли площадь",
      variant: (n) => ({
        problem: String.raw`a=${n},\ b=${n + 4},\ h=3`,
        steps: [
          String.raw`m=(${n}+${n + 4})/2=${n + 2}`,
          String.raw`S=${n + 2}\cdot3`,
        ],
        answer: String.raw`S=${3 * (n + 2)}`,
        diagram: { kind: "trap", values: [n + 4, n, 3, 2] },
      }),
    },
  ],
];

// Grade 9
const grade9: Unit[][] = [
  [
    {
      chapter: 9,
      title: "Линейные неравенства",
      rule: "При прибавлении одного числа к обеим частям порядок сохраняется. При умножении или делении на отрицательное число знак меняется.",
      identity: String.raw`a<b\Rightarrow -a>-b`,
      note: "Строгая граница не входит в множество решений.",
      goal: "Реши неравенство",
      variant: (n) => ({
        problem: String.raw`-2x<-${2 * n}`,
        steps: [String.raw`2x>${2 * n}`, String.raw`x>${2 * n}/2`],
        answer: String.raw`x>${n}`,
        diagram: { kind: "ray", values: [n, 1] },
      }),
    },
    {
      chapter: 11,
      title: "Метод интервалов",
      rule: "Нули числителя и знаменателя делят прямую на интервалы постоянного знака. На каждом интервале достаточно проверить одну точку.",
      identity: String.raw`x\ne b,\quad \frac{x-a}{x-b}<0\iff (x-a)(x-b)<0`,
      note: "Точка, где знаменатель равен нулю, исключается всегда.",
      goal: "Реши неравенство",
      variant: (n) => ({
        problem: String.raw`\frac{x-${n}}{x-1}<0`,
        steps: [String.raw`x\ne1,\quad(x-${n})(x-1)<0`, String.raw`1<x<${n}`],
        answer: String.raw`x\in(1,${n})`,
        diagram: { kind: "interval", values: [1, n] },
      }),
    },
    {
      chapter: 9,
      title: "Системы неравенств",
      rule: "Для системы нужны значения, удовлетворяющие каждому из условий. Отметь оба промежутка и оставь их пересечение.",
      identity: String.raw`x>a,\ x<b\iff a<x<b`,
      note: "Если общих точек нет, система не имеет решений.",
      goal: "Реши систему неравенств",
      variant: (n) => ({
        problem: String.raw`2x>2,\quad x+1<${n + 1}`,
        steps: [String.raw`x>1`, String.raw`x<${n + 1}-1`],
        answer: String.raw`x\in(1,${n})`,
        diagram: { kind: "interval", values: [1, n] },
      }),
    },
  ],
  [
    {
      chapter: 23,
      title: "Сдвиги параболы",
      rule: "Замена аргумента сдвигает график по горизонтали, а добавление константы изменяет высоту каждой точки.",
      identity: String.raw`y=(x-h)^2+k,\quad V(h,k)`,
      note: "Знак внутри скобок противоположен направлению горизонтального сдвига.",
      goal: "Найди вершину параболы",
      variant: (n) => ({
        problem: String.raw`y=(x-${n})^2+2`,
        steps: [String.raw`(x-${n})^2\ge0`, String.raw`x=${n}\Rightarrow y=2`],
        answer: String.raw`V(${n},2)`,
        diagram: { kind: "poly", values: [1, -2 * n, n * n + 2] },
      }),
    },
    {
      chapter: 22,
      title: "Квадратичная функция и экстремум",
      rule: "У параболы есть ось симметрии. Если ветви направлены вниз, значение в вершине является наибольшим.",
      identity: String.raw`f(x)=ax^2+bx+c,\quad x_0=-\frac b{2a},\quad a\ne0`,
      note: "Если задан лишь отрезок, проверь также его концы.",
      goal: "Найди максимум функции",
      variant: (n) => ({
        problem: String.raw`y=-x^2+${2 * n}x`,
        steps: [
          String.raw`x_0=-${2 * n}/(-2)=${n}`,
          String.raw`y_0=-${n * n}+${2 * n * n}`,
        ],
        answer: String.raw`y_{\max}=${n * n}`,
        diagram: { kind: "poly", values: [-1, 2 * n, 0] },
      }),
    },
    {
      chapter: 20,
      title: "Нелинейная система",
      rule: "Точки пересечения графиков удовлетворяют обоим уравнениям. Приравняй выражения для второй координаты и найди все значения первой.",
      identity: String.raw`y=f(x),\ y=g(x)\Rightarrow f(x)=g(x)`,
      note: "Для каждого найденного аргумента отдельно вычисли значение функции.",
      goal: "Реши систему уравнений",
      variant: (n) => ({
        problem: String.raw`y=x^2,\quad y=${n}x`,
        steps: [String.raw`x(x-${n})=0`, String.raw`x=0\ \lor\ x=${n}`],
        answer: String.raw`(0,0),\quad (${n},${n * n})`,
        diagram: { kind: "intersection", values: [n] },
      }),
    },
  ],
  [
    {
      chapter: 21,
      title: "Арифметическая прогрессия",
      rule: "Каждый следующий член получается прибавлением одной и той же разности. От первого члена до нужного на один шаг меньше, чем номер члена.",
      identity: String.raw`a_n=a_1+(n-1)d,\quad S_n=n(a_1+a_n)/2`,
      note: "Разность может быть отрицательной или нулевой.",
      goal: "Найди член последовательности",
      variant: (n) => ({
        problem: String.raw`a_1=3,\ d=2,\ n=${n}`,
        steps: [
          String.raw`a_{${n}}=3+(${n}-1)\cdot2`,
          String.raw`3+${2 * (n - 1)}`,
        ],
        answer: String.raw`a_{${n}}=${2 * n + 1}`,
        diagram: { kind: "sequence", values: [3, 2, n] },
      }),
    },
    {
      chapter: 21,
      title: "Геометрическая прогрессия",
      rule: "Каждый следующий член получается умножением на постоянный знаменатель. Для суммы вычти из неё ту же сумму, умноженную на знаменатель.",
      identity: String.raw`b_n=b_1q^{n-1},\quad S_n=b_1\frac{q^n-1}{q-1},\ q\ne1`,
      note: "При единичном знаменателе все члены одинаковы, поэтому сумма равна первому члену, умноженному на их число.",
      goal: "Найди сумму первых членов",
      variant: (n) => ({
        problem: String.raw`b_1=1,\ q=2,\ n=${n}`,
        steps: [
          String.raw`S_{${n}}=\frac{2^${n}-1}{2-1}`,
          String.raw`S_{${n}}=${2 ** n}-1`,
        ],
        answer: String.raw`S_{${n}}=${2 ** n - 1}`,
        diagram: { kind: "sequence", values: [1, 2, n, 1] },
      }),
    },
  ],
  [
    {
      chapter: 28,
      title: "Вероятность события",
      rule: "Если все исходы равновозможны, вероятность равна доле исходов, благоприятных событию. Вероятность противоположного события дополняет её до единицы.",
      identity: String.raw`P(A)=m/N,\quad P(\overline A)=1-P(A)`,
      note: "Подсчитай все возможные исходы, включая неблагоприятные.",
      goal: "Найди вероятность по числу благоприятных исходов",
      variant: (n) => ({
        problem: String.raw`m=${n},\ N=10`,
        steps: [String.raw`P(A)=m/10`, String.raw`P(A)=${n}/10`],
        answer: String.raw`P(A)=0.${n}`,
        diagram: { kind: "fraction", values: [n, 10] },
      }),
    },
    {
      chapter: 28,
      title: "Среднее и медиана",
      rule: "Среднее получают делением суммы данных на их количество. Медиана упорядоченного ряда делит его пополам.",
      identity: String.raw`\bar x=\frac{x_1+\cdots+x_m}{m}`,
      note: "При чётном количестве наблюдений медиана равна среднему двух центральных значений.",
      goal: "Вычисли среднее и медиану",
      variant: (n) => ({
        problem: String.raw`${n + 5},\ ${n},\ ${n + 1}`,
        steps: [
          String.raw`${n}<${n + 1}<${n + 5}`,
          String.raw`\bar x=${3 * n + 6}/3`,
        ],
        answer: String.raw`\bar x=${n + 2},\quad Me=${n + 1}`,
        diagram: { kind: "bars", values: [n, n + 1, n + 5] },
      }),
    },
  ],
  [
    {
      chapter: 42,
      title: "Расстояние на плоскости",
      rule: "Проведи через точки горизонтальную и вертикальную прямые. Разности координат образуют катеты, а отрезок между точками служит гипотенузой.",
      identity: String.raw`d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}`,
      note: "Отрицательная разность координат после возведения в квадрат даёт положительный вклад.",
      goal: "Найди расстояние между точками",
      variant: (n) => ({
        problem: String.raw`A(1,2),\ B(${1 + 3 * n},${2 + 4 * n})`,
        steps: [
          String.raw`\Delta x=${3 * n},\ \Delta y=${4 * n}`,
          String.raw`d=\sqrt{${9 * n * n}+${16 * n * n}}`,
        ],
        answer: String.raw`d=${5 * n}`,
        diagram: { kind: "vector", values: [1, 2, 1 + 3 * n, 2 + 4 * n] },
      }),
    },
    {
      chapter: 42,
      title: "Уравнение окружности",
      rule: "Точка лежит на окружности, когда расстояние до центра равно радиусу. Запиши это условие через квадраты координат.",
      identity: String.raw`(x-a)^2+(y-b)^2=r^2`,
      note: "В правой части стоит квадрат радиуса.",
      goal: "Запиши уравнение окружности",
      variant: (n) => ({
        problem: String.raw`O(1,-2),\ r=${n}`,
        steps: [
          String.raw`(x-1)^2+(y-(-2))^2=${n}^2`,
          String.raw`r^2=${n * n}`,
        ],
        answer: String.raw`(x-1)^2+(y+2)^2=${n * n}`,
        diagram: { kind: "orbit", values: [1, -2, n] },
      }),
    },
  ],
  [
    {
      chapter: 43,
      title: "Координаты вектора",
      rule: "Вектор показывает направленное перемещение. Чтобы найти его координаты, вычти из координат конца координаты начала.",
      identity: String.raw`\overrightarrow{AB}=(x_B-x_A,y_B-y_A)`,
      note: "При перестановке начала и конца оба знака меняются.",
      goal: "Найди координаты вектора",
      variant: (n) => ({
        problem: String.raw`A(-1,2),\ B(${n},0)`,
        steps: [String.raw`x=${n}-(-1)`, String.raw`y=0-2`],
        answer: String.raw`\overrightarrow{AB}=(${n + 1},-2)`,
        diagram: { kind: "vector", values: [-1, 2, n, 0] },
      }),
    },
    {
      chapter: 43,
      title: "Скалярное произведение",
      rule: "Умножь соответствующие координаты и сложи результаты. Нулевое произведение ненулевых векторов означает перпендикулярность.",
      identity: String.raw`\vec a\cdot\vec b=a_xb_x+a_yb_y=|\vec a||\vec b|\cos\alpha`,
      note: "Скалярное произведение является числом.",
      goal: "Вычисли скалярное произведение",
      variant: (n) => ({
        problem: String.raw`a=(${n},2),\ b=(3,-1)`,
        steps: [String.raw`${n}\cdot3+2\cdot(-1)`, String.raw`${3 * n}-2`],
        answer: String.raw`${3 * n - 2}`,
        diagram: { kind: "vectors", values: [n, 2, 3, -1] },
      }),
    },
  ],
  [
    {
      chapter: 30,
      title: "Теорема косинусов",
      rule: "Длина третьей стороны определяется двумя известными сторонами и углом между ними. При прямом угле получаем теорему Пифагора.",
      identity: String.raw`c^2=a^2+b^2-2ab\cos C`,
      note: "У тупого угла косинус отрицательный, поэтому квадрат третьей стороны увеличивается.",
      goal: "Найди третью сторону",
      variant: (n) => ({
        problem: String.raw`a=${n},\ b=${2 * n},\ C=60^\circ`,
        steps: [
          String.raw`c^2=${5 * n * n}-${4 * n * n}\cdot\tfrac12`,
          String.raw`c^2=${3 * n * n}`,
        ],
        answer: String.raw`c=${n}\sqrt3`,
        diagram: { kind: "sas", values: [n, 2 * n, 60] },
      }),
    },
    {
      chapter: 30,
      title: "Теорема синусов",
      rule: "Отношение стороны к синусу противолежащего угла одинаково для всех сторон и равно диаметру описанной окружности.",
      identity: String.raw`\frac a{\sin A}=\frac b{\sin B}=2R`,
      note: "Проверь, что сторона и угол в одной дроби лежат напротив друг друга.",
      goal: "Найди вторую сторону",
      variant: (n) => ({
        problem: String.raw`a=${n},\ A=30^\circ,\ B=90^\circ`,
        steps: [String.raw`b=a\sin B/\sin A`, String.raw`b=${n}\cdot1/(1/2)`],
        answer: String.raw`b=${2 * n}`,
        diagram: { kind: "right", values: [Math.sqrt(3) * n, n] },
      }),
    },
    {
      chapter: 35,
      title: "Длина дуги и площадь сектора",
      rule: "Отношение центрального угла к полному обороту равно доле длины окружности и доле площади круга.",
      identity: String.raw`L=\frac{\alpha}{360^\circ}2\pi r,\quad S=\frac{\alpha}{360^\circ}\pi r^2`,
      note: "В этой формуле центральный угол измеряют в градусах.",
      goal: "Вычисли площадь сектора",
      variant: (n) => ({
        problem: String.raw`r=6,\ \alpha=${10 * n}^\circ`,
        steps: [
          String.raw`S=\frac{${10 * n}}{360}\cdot36\pi`,
          String.raw`S=\frac{${10 * n}}{10}\pi`,
        ],
        answer: String.raw`S=${n}\pi`,
        diagram: { kind: "sector", values: [10 * n] },
      }),
    },
  ],
  [
    {
      chapter: 44,
      title: "Симметрия и поворот",
      rule: "При отражении относительно горизонтальной оси первая координата сохраняется. Поворот вокруг начала координат на четверть оборота против часовой стрелки меняет координаты местами и знак новой первой координаты.",
      identity: String.raw`(x,y)\mapsto(x,-y),\quad (x,y)\mapsto(-y,x)`,
      note: "Движение сохраняет расстояния между точками.",
      goal: "Отрази точку относительно горизонтальной оси и затем поверни на четверть оборота против часовой стрелки",
      variant: (n) => ({
        problem: String.raw`A(${n},2)`,
        steps: [String.raw`A'(${n},-2)`, String.raw`A''(-(-2),${n})`],
        answer: String.raw`A''(2,${n})`,
        diagram: { kind: "vectors", values: [n, 2, 2, n] },
      }),
    },
    {
      chapter: 44,
      title: "Гомотетия",
      rule: "При гомотетии из начала координат обе координаты точки умножаются на один коэффициент. Длины меняются в модуль этого коэффициента раз.",
      identity: String.raw`(x,y)\mapsto(kx,ky),\quad k\ne0`,
      note: "При отрицательном коэффициенте образ лежит на противоположном луче.",
      goal: "Найди образ точки при гомотетии с центром в начале координат",
      variant: (n) => ({
        problem: String.raw`A(2,1),\ k=${n}`,
        steps: [String.raw`x'=2\cdot${n}`, String.raw`y'=1\cdot${n}`],
        answer: String.raw`A'(${2 * n},${n})`,
        diagram: { kind: "vectors", values: [2, 1, 2 * n, n] },
      }),
    },
  ],
];

// Grade 10
const grade10: Unit[][] = [
  [
    {
      chapter: 5,
      title: "Степень с рациональным показателем",
      rule: "Знаменатель показателя задаёт степень корня, а числитель задаёт степень результата. Для положительного основания порядок этих действий можно менять.",
      identity: String.raw`a^{p/q}=(\sqrt[q]{a})^p,\quad a>0,\ p\in\mathbb Z,\ q\in\mathbb N_{>0}`,
      note: "При чётном показателе корня отрицательное подкоренное выражение недопустимо.",
      goal: "Найди значение",
      variant: (n) => ({
        problem: String.raw`${n * n}^{3/2}`,
        steps: [String.raw`(\sqrt{${n * n}})^3`, String.raw`${n}^3`],
        answer: String.raw`${n ** 3}`,
        diagram: { kind: "power", values: [1.5, n * n] },
      }),
    },
    {
      chapter: 22,
      title: "Область определения",
      rule: "Область определения состоит из всех аргументов, для которых формула имеет смысл. Квадратный корень в знаменателе требует строго положительного подкоренного выражения.",
      identity: String.raw`f(x)=1/\sqrt{u(x)}\Rightarrow u(x)>0`,
      note: "Проверь каждое ограничение отдельно и возьми их пересечение.",
      goal: "Найди область определения",
      variant: (n) => ({
        problem: String.raw`y=\frac1{\sqrt{x-${n}}}`,
        steps: [String.raw`x-${n}\ge0,\quad x-${n}\ne0`, String.raw`x>${n}`],
        answer: String.raw`D=(${n},+\infty)`,
        diagram: { kind: "ray", values: [n, 1] },
      }),
    },
    {
      chapter: 8,
      title: "Модуль и преобразования графика",
      rule: "Модуль сохраняет неотрицательные значения функции, а отрицательные меняет на противоположные. Поэтому участки ниже оси отражаются вверх.",
      identity: String.raw`|u|=\max(u,-u)`,
      note: "Модуль аргумента и модуль значения функции действуют на разные части графика.",
      goal: "Реши уравнение",
      variant: (n) => ({
        problem: String.raw`|x-${n}|=2`,
        steps: [String.raw`x-${n}=\pm2`, String.raw`x=${n}\pm2`],
        answer: String.raw`x_1=${n - 2},\quad x_2=${n + 2}`,
        diagram: { kind: "absolute", values: [n] },
      }),
    },
  ],
  [
    {
      chapter: 12,
      title: "Уравнения с радикалами",
      rule: "Выдели корень в одной части уравнения. Для неотрицательной правой части возведение в квадрат равносильно исходному условию при допустимом подкоренном выражении.",
      identity: String.raw`\sqrt{u}=v\iff u=v^2,\ v\ge0`,
      note: "Подстановка в исходное равенство отсеивает посторонние корни.",
      goal: "Реши уравнение",
      variant: (n) => ({
        problem: String.raw`\sqrt{x+1}=${n}`,
        steps: [
          String.raw`x+1=${n * n}`,
          String.raw`\sqrt{${n * n - 1}+1}=${n}`,
        ],
        answer: String.raw`x=${n * n - 1}`,
        diagram: { kind: "radical", values: [n] },
      }),
    },
    {
      chapter: 13,
      title: "Неравенства с радикалами",
      rule: "Функция квадратного корня возрастает на неотрицательной полуоси. При положительной правой части можно сравнить квадраты обеих частей.",
      identity: String.raw`\sqrt u<b\iff 0\le u<b^2,\ b>0`,
      note: "Нижнюю границу даёт условие существования корня.",
      goal: "Реши неравенство",
      variant: (n) => ({
        problem: String.raw`\sqrt{x}<${n}`,
        steps: [String.raw`x\ge0,\quad x<${n}^2`, String.raw`0\le x<${n * n}`],
        answer: String.raw`x\in[0,${n * n})`,
        diagram: { kind: "interval", values: [0, n * n, 1] },
      }),
    },
  ],
  [
    {
      chapter: 7,
      title: "Радианы и единичная окружность",
      rule: "Мера угла в радианах равна отношению длины дуги к радиусу. На единичной окружности абсцисса точки равна косинусу, а ордината синусу.",
      identity: String.raw`180^\circ=\pi\ \mathrm{rad},\quad \sin^2x+\cos^2x=1`,
      note: "Положительные углы отсчитывают против часовой стрелки от положительной полуоси.",
      goal: "Переведи угол в радианы",
      variant: (n) => ({
        problem: String.raw`\alpha=${30 * n}^\circ`,
        steps: [
          String.raw`\alpha=${30 * n}\cdot\pi/180`,
          String.raw`${30 * n}/180=${n}/6`,
        ],
        answer: String.raw`\alpha=\frac{${n}\pi}6`,
        diagram: { kind: "unit", values: [30 * n] },
      }),
    },
    {
      chapter: 18,
      title: "Тригонометрические уравнения",
      rule: "Нули синуса лежат на горизонтальном диаметре единичной окружности. Соседние решения отличаются на половину оборота.",
      identity: String.raw`\sin t=0\iff t=\pi k,\ k\in\mathbb Z`,
      note: "Раздели на коэффициент весь аргумент, включая периодическую часть.",
      goal: "Реши уравнение",
      variant: (n) => ({
        problem: String.raw`\sin(${n}x)=0`,
        steps: [String.raw`${n}x=\pi k`, String.raw`x=\pi k/${n}`],
        answer: String.raw`x=\frac{\pi k}{${n}},\ k\in\mathbb Z`,
        diagram: { kind: "sine", values: [n] },
      }),
    },
    {
      chapter: 19,
      title: "Тригонометрические неравенства",
      rule: "Синус положителен на верхней полуокружности. Запиши соответствующий интервал аргумента и добавь все полные обороты.",
      identity: String.raw`\sin t>0\iff 2\pi k<t<\pi+2\pi k,\ k\in\mathbb Z`,
      note: "При строгом неравенстве концы дуги исключаются.",
      goal: "Реши неравенство",
      variant: (n) => ({
        problem: String.raw`\sin(${n}x)>0`,
        steps: [
          String.raw`2\pi k<${n}x<\pi+2\pi k`,
          String.raw`\frac{2\pi k}{${n}}<x<\frac{(2k+1)\pi}{${n}}`,
        ],
        answer: String.raw`x\in\left(\frac{2\pi k}{${n}},\frac{(2k+1)\pi}{${n}}\right),\ k\in\mathbb Z`,
        diagram: { kind: "sine", values: [n, 1] },
      }),
    },
    {
      chapter: 7,
      title: "Формулы сложения и двойного угла",
      rule: "При сложении углов синус выражается через синусы и косинусы обоих углов. Если углы равны, два слагаемых совпадают.",
      identity: String.raw`\sin(a+b)=\sin a\cos b+\cos a\sin b`,
      note: "Удвоение аргумента не означает удвоения значения синуса.",
      goal: "Упрости выражение",
      variant: (n) => ({
        problem: String.raw`${2 * n}\sin x\cos x`,
        steps: [
          String.raw`${n}(2\sin x\cos x)`,
          String.raw`2\sin x\cos x=\sin(2x)`,
        ],
        answer: String.raw`${n}\sin(2x)`,
        diagram: { kind: "double", values: [n] },
      }),
    },
  ],
  [
    {
      chapter: 24,
      title: "Производная и скорость",
      rule: "Средняя скорость равна отношению приращения пути ко времени. Предел этого отношения при стремлении промежутка к нулю даёт мгновенную скорость.",
      identity: String.raw`v(t)=s'(t),\quad (t^m)'=mt^{m-1}`,
      note: "Значение функции описывает пройденный путь, производная описывает скорость его изменения.",
      goal: "Найди мгновенную скорость",
      variant: (n) => ({
        problem: String.raw`s(t)=t^2,\ t=${n}`,
        steps: [String.raw`s'(t)=2t`, String.raw`v(${n})=2\cdot${n}`],
        answer: String.raw`v(${n})=${2 * n}`,
        diagram: { kind: "tangentLine", values: [n] },
      }),
    },
    {
      chapter: 24,
      title: "Касательная к графику",
      rule: "Производная в точке равна угловому коэффициенту касательной. Прямая проходит через точку графика с выбранным аргументом.",
      identity: String.raw`y=f(a)+f'(a)(x-a)`,
      note: "Свободный член касательной в общем случае отличается от значения функции в точке.",
      goal: "Запиши уравнение касательной",
      variant: (n) => ({
        problem: String.raw`f(x)=x^2,\ a=${n}`,
        steps: [
          String.raw`f(${n})=${n * n},\quad f'(${n})=${2 * n}`,
          String.raw`y=${n * n}+${2 * n}(x-${n})`,
        ],
        answer: String.raw`y=${2 * n}x-${n * n}`,
        diagram: { kind: "tangentLine", values: [n] },
      }),
    },
    {
      chapter: 25,
      title: "Возрастание и экстремумы",
      rule: "На интервале положительной производной функция возрастает. Смена знака производной с минуса на плюс даёт локальный минимум.",
      identity: String.raw`f'(x)>0\Rightarrow f\nearrow,\qquad f'(x)<0\Rightarrow f\searrow`,
      note: "Нулевой производной недостаточно для вывода об экстремуме. Проверь знаки по обе стороны.",
      goal: "Найди точку минимума",
      variant: (n) => ({
        problem: String.raw`f(x)=x^2-${2 * n}x`,
        steps: [
          String.raw`f'(x)=2x-${2 * n}=0`,
          String.raw`x<${n}:\ f'<0,\quad x>${n}:\ f'>0`,
        ],
        answer: String.raw`M(${n},-${n * n})`,
        diagram: { kind: "poly", values: [1, -2 * n, 0] },
      }),
    },
    {
      chapter: 24,
      title: "Производная произведения",
      rule: "При дифференцировании произведения по очереди бери производную каждого множителя и складывай два результата.",
      identity: String.raw`(uv)'=u'v+uv'`,
      note: "Произведение производных обычно даёт неверный ответ.",
      goal: "Найди производную",
      variant: (n) => ({
        problem: String.raw`f(x)=x(x+${n})`,
        steps: [
          String.raw`f'(x)=1\cdot(x+${n})+x\cdot1`,
          String.raw`f'(x)=x+${n}+x`,
        ],
        answer: String.raw`f'(x)=2x+${n}`,
        diagram: { kind: "product", values: [n] },
      }),
    },
  ],
  [
    {
      chapter: 36,
      title: "Плоскость через три точки",
      rule: "Через три точки, не лежащие на одной прямой, проходит ровно одна плоскость. Для трёх вершин основания коробки высота одинакова.",
      identity: String.raw`z_A=z_B=z_C=h,\ \overrightarrow{AB}\times\overrightarrow{AC}\ne\vec0\Rightarrow (ABC):z=h`,
      note: "Если все точки лежат на одной прямой, возможных плоскостей бесконечно много.",
      goal: "Запиши уравнение горизонтальной плоскости через три точки",
      variant: (n) => ({
        problem: String.raw`A(0,0,${n}),\ B(3,0,${n}),\ C(0,2,${n})`,
        steps: [
          String.raw`AB=3,\quad AC=2,\quad AB\perp AC`,
          String.raw`z_A=z_B=z_C=${n}`,
        ],
        answer: String.raw`z=${n}`,
        diagram: { kind: "box", values: [3, 2, n] },
      }),
    },
    {
      chapter: 36,
      title: "Скрещивающиеся прямые",
      rule: "Прямые, не лежащие в одной плоскости, называют скрещивающимися. В прямоугольной коробке две непараллельные противоположно расположенные прямые могут иметь общий перпендикуляр.",
      identity: String.raw`AB\perp AD,\quad AD\perp DD'`,
      note: "Расстояние между скрещивающимися прямыми равно длине их общего перпендикуляра.",
      goal: "Найди расстояние между прямыми AB и DD′ в прямоугольном параллелепипеде",
      variant: (n) => ({
        problem: String.raw`AB=4,\ AD=${n},\ AA'=3`,
        steps: [
          String.raw`AB\perp AD,\quad DD'\perp AD`,
          String.raw`d(AB,DD')=AD`,
        ],
        answer: String.raw`d=${n}`,
        diagram: { kind: "box", values: [4, n, 3] },
      }),
    },
  ],
  [
    {
      chapter: 36,
      title: "Параллельность прямой и плоскости",
      rule: "Если прямая вне плоскости параллельна прямой этой плоскости, то она параллельна плоскости. Расстояние можно измерять от любой её точки.",
      identity: String.raw`AB\parallel A'B',\quad AB\parallel (A'B'C')`,
      note: "Сначала исключи случай, когда вся прямая лежит в плоскости.",
      goal: "Найди расстояние от нижнего ребра до верхней грани коробки",
      variant: (n) => ({
        problem: String.raw`AB=4,\ BC=3,\ AA'=${n}`,
        steps: [String.raw`AA'\perp(A'B'C')`, String.raw`d(AB,(A'B'C'))=AA'`],
        answer: String.raw`d=${n}`,
        diagram: { kind: "box", values: [4, 3, n] },
      }),
    },
    {
      chapter: 36,
      title: "Параллельные сечения",
      rule: "Две параллельные плоскости отсекают на параллельных прямых равные отрезки. Горизонтальное сечение прямой призмы повторяет основание.",
      identity: String.raw`S_{\parallel}^{\rm prism}=S_0`,
      note: "Равенство площадей сечений справедливо для призмы. В пирамиде сечения уменьшаются к вершине.",
      goal: "Найди площадь сечения коробки параллельно основанию",
      variant: (n) => ({
        problem: String.raw`a=${n},\ b=3,\ h=4`,
        steps: [String.raw`S=ab`, String.raw`S=${n}\cdot3`],
        answer: String.raw`S=${3 * n}`,
        diagram: { kind: "section", values: [n, 3, 4] },
      }),
    },
  ],
  [
    {
      chapter: 36,
      title: "Наклонная и её проекция",
      rule: "Перпендикуляр к плоскости образует прямоугольный треугольник с наклонной и её ортогональной проекцией.",
      identity: String.raw`l^2=h^2+p^2`,
      note: "Длина проекции не превосходит длины наклонной.",
      goal: "Найди длину проекции",
      variant: (n) => ({
        problem: String.raw`l=${5 * n},\ h=${3 * n}`,
        steps: [
          String.raw`p^2=${25 * n * n}-${9 * n * n}`,
          String.raw`p=\sqrt{${16 * n * n}}`,
        ],
        answer: String.raw`p=${4 * n}`,
        diagram: { kind: "right", values: [4 * n, 3 * n] },
      }),
    },
    {
      chapter: 36,
      title: "Угол между прямой и плоскостью",
      rule: "Острый угол между наклонной и её проекцией измеряет наклон прямой к плоскости. Отношение высоты к проекции даёт тангенс угла.",
      identity: String.raw`\tan\alpha=h/p`,
      note: "Угол между наклонной и нормалью дополняет искомый угол до прямого.",
      goal: "Найди тангенс угла наклона",
      variant: (n) => ({
        problem: String.raw`h=${n},\ p=10`,
        steps: [String.raw`\tan\alpha=h/p`, String.raw`\tan\alpha=${n}/10`],
        answer: String.raw`\tan\alpha=0.${n}`,
        diagram: { kind: "right", values: [10, n] },
      }),
    },
    {
      chapter: 36,
      title: "Двугранный угол",
      rule: "Плоскость, перпендикулярная ребру двугранного угла, пересекает его грани по двум лучам. Угол между ними равен линейному углу двугранного угла.",
      identity: String.raw`OA\perp l,\quad OB\perp l,\quad \varphi=\angle AOB`,
      note: "Оба перпендикуляра должны выходить из одной точки ребра.",
      goal: "Найди угол между гранями по смежному линейному углу",
      variant: (n) => ({
        problem: String.raw`\beta=${15 * n}^\circ`,
        steps: [
          String.raw`\varphi+\beta=180^\circ`,
          String.raw`\varphi=180^\circ-${15 * n}^\circ`,
        ],
        answer: String.raw`\varphi=${180 - 15 * n}^\circ`,
        diagram: { kind: "angle", values: [15 * n, 180] },
      }),
    },
  ],
  [
    {
      chapter: 42,
      title: "Расстояние в пространстве",
      rule: "Примени теорему Пифагора сначала в основании, затем к диагонали основания и высоте. Получится сумма квадратов трёх разностей координат.",
      identity: String.raw`d^2=(\Delta x)^2+(\Delta y)^2+(\Delta z)^2`,
      note: "Все координаты измеряй в одном масштабе.",
      goal: "Найди расстояние от начала координат",
      variant: (n) => ({
        problem: String.raw`A(${n},${2 * n},${2 * n})`,
        steps: [
          String.raw`d^2=${n * n}+${4 * n * n}+${4 * n * n}`,
          String.raw`d=\sqrt{${9 * n * n}}`,
        ],
        answer: String.raw`d=${3 * n}`,
        diagram: { kind: "diagonal", values: [n, 2 * n, 2 * n] },
      }),
    },
    {
      chapter: 43,
      title: "Скалярное произведение в пространстве",
      rule: "В трёхмерном пространстве к сумме произведений первых двух координат добавляется произведение третьих. По знаку результата можно различить острый и тупой углы.",
      identity: String.raw`a\cdot b=a_x b_x+a_y b_y+a_z b_z`,
      note: "Для вычисления косинуса раздели результат на произведение длин ненулевых векторов.",
      goal: "Вычисли скалярное произведение",
      variant: (n) => ({
        problem: String.raw`a=(${n},2,1),\ b=(1,1,2)`,
        steps: [String.raw`${n}\cdot1+2\cdot1+1\cdot2`, String.raw`${n}+4`],
        answer: String.raw`${n + 4}`,
        diagram: { kind: "vectors3", values: [n, 2, 1, 1, 1, 2] },
      }),
    },
  ],
];

// Grade 11
const grade11: Unit[][] = [
  [
    {
      chapter: 14,
      title: "Показательные уравнения",
      rule: "Представь обе части в виде степеней с одним основанием. Показательная функция с допустимым основанием строго монотонна, поэтому равные значения имеют равные показатели.",
      identity: String.raw`a^u=a^v\iff u=v,\quad a>0,\ a\ne1`,
      note: "После приведения к общему основанию сравнивай показатели целиком.",
      goal: "Реши уравнение",
      variant: (n) => ({
        problem: String.raw`2^{x+1}=${2 ** (n + 1)}`,
        steps: [String.raw`2^{x+1}=2^{${n + 1}}`, String.raw`x+1=${n + 1}`],
        answer: String.raw`x=${n}`,
        diagram: { kind: "exp", values: [2, n + 1] },
      }),
    },
    {
      chapter: 15,
      title: "Показательные неравенства",
      rule: "При основании больше единицы показательная функция возрастает. При основании между нулём и единицей она убывает, поэтому порядок показателей меняется.",
      identity: String.raw`0<a<1:\quad a^u>a^v\iff u<v`,
      note: "Перед сравнением показателей проверь основание.",
      goal: "Реши неравенство",
      variant: (n) => ({
        problem: String.raw`(1/2)^x>\frac1{${2 ** n}}`,
        steps: [String.raw`(1/2)^x>(1/2)^${n}`, String.raw`x<${n}`],
        answer: String.raw`x\in(-\infty,${n})`,
        diagram: { kind: "exp", values: [0.5, n] },
      }),
    },
    {
      chapter: 14,
      title: "Замена переменной в показательном уравнении",
      rule: "Если одна степень является квадратом другой, обозначь меньшую степень переменной. Получится квадратное уравнение.",
      identity: String.raw`4^x=(2^x)^2,\quad t=2^x>0`,
      note: "Отрицательные и нулевые значения вспомогательной переменной исключаются.",
      goal: "Реши уравнение",
      variant: (n) => ({
        problem: String.raw`4^x-${2 ** n}\cdot 2^x=0`,
        steps: [
          String.raw`t(t-${2 ** n})=0`,
          String.raw`t>0\Rightarrow 2^x=${2 ** n}`,
        ],
        answer: String.raw`x=${n}`,
        diagram: { kind: "exp", values: [2, n] },
      }),
    },
  ],
  [
    {
      chapter: 6,
      title: "Свойства логарифма",
      rule: "Логарифм показывает, в какую степень нужно возвести основание, чтобы получить аргумент. Умножению положительных аргументов соответствует сложение логарифмов.",
      identity: String.raw`\log_a(uv)=\log_a u+\log_a v,\quad u,v,a>0,\ a\ne1`,
      note: "У суммы аргументов такого правила нет.",
      goal: "Найди значение",
      variant: (n) => ({
        problem: String.raw`\log_2${2 ** n}+\log_2 4`,
        steps: [
          String.raw`\log_2(${2 ** n}\cdot4)`,
          String.raw`\log_2 2^{${n + 2}}`,
        ],
        answer: String.raw`${n + 2}`,
        diagram: { kind: "log", values: [2, n + 2] },
      }),
    },
    {
      chapter: 16,
      title: "Логарифмические уравнения",
      rule: "Запиши условие положительности аргумента. Перейди от логарифмической записи к равносильному показательному равенству.",
      identity: String.raw`\log_a u=b\iff u=a^b,\quad a>0,\ a\ne1`,
      note: "В логарифме может стоять выражение, которое положительно только на части числовой оси.",
      goal: "Реши уравнение",
      variant: (n) => ({
        problem: String.raw`\log_2(x-1)=${n}`,
        steps: [String.raw`x>1,\quad x-1=2^${n}`, String.raw`x=${2 ** n}+1`],
        answer: String.raw`x=${2 ** n + 1}`,
        diagram: { kind: "log", values: [2, n, 1] },
      }),
    },
    {
      chapter: 17,
      title: "Логарифмические неравенства",
      rule: "Логарифм с основанием больше единицы возрастает на положительной полуоси. Решение сравнения аргументов пересекай с областью определения.",
      identity: String.raw`a>1:\quad \log_a x<b\iff 0<x<a^b`,
      note: "Если основание между нулём и единицей, направление сравнения меняется.",
      goal: "Реши неравенство",
      variant: (n) => ({
        problem: String.raw`\log_2 x<${n}`,
        steps: [String.raw`x>0,\quad x<2^${n}`, String.raw`0<x<${2 ** n}`],
        answer: String.raw`x\in(0,${2 ** n})`,
        diagram: { kind: "log", values: [2, n] },
      }),
    },
  ],
  [
    {
      chapter: 26,
      title: "Семейство первообразных",
      rule: "Первообразная имеет производную, равную исходной функции. Прибавление константы не меняет производную, поэтому решений бесконечно много.",
      identity: String.raw`\int x^m\,dx=\frac{x^{m+1}}{m+1}+C,\quad m\ne-1,\ x>0`,
      note: "Дифференцирование полученной функции позволяет проверить ответ.",
      goal: "Найди все первообразные",
      variant: (n) => ({
        problem: String.raw`f(x)=${2 * n}x`,
        steps: [
          String.raw`\int${2 * n}x\,dx=${2 * n}\frac{x^2}2+C`,
          String.raw`(${n}x^2+C)'=${2 * n}x`,
        ],
        answer: String.raw`F(x)=${n}x^2+C`,
        diagram: { kind: "poly", values: [n, 0, 0] },
      }),
    },
    {
      chapter: 26,
      title: "Определённый интеграл и площадь",
      rule: "Для непрерывной функции на отрезке вычисли разность значений первообразной на границах. Если функция неотрицательна, результат равен площади под графиком.",
      identity: String.raw`\int_a^b f(x)\,dx=F(b)-F(a),\quad F'=f`,
      note: "Для геометрической площади меняющей знак функции раздели отрезок по нулям и сложи модули интегралов.",
      goal: "Вычисли площадь под графиком",
      variant: (n) => ({
        problem: String.raw`\int_0^${n}2x\,dx`,
        steps: [String.raw`F(x)=x^2`, String.raw`F(${n})-F(0)=${n}^2-0`],
        answer: String.raw`S=${n * n}`,
        diagram: { kind: "area", values: [n] },
      }),
    },
    {
      chapter: 26,
      title: "Площадь между графиками",
      rule: "Вертикальная полоска между кривыми имеет высоту, равную разности верхней и нижней функций. Границы интегрирования можно найти из точек пересечения.",
      identity: String.raw`S=\int_a^b(f(x)-g(x))\,dx,\quad f\ge g,\ a<b`,
      note: "Если графики меняются местами, разбей интеграл на части.",
      goal: "Найди площадь между прямой и параболой",
      variant: (n) => ({
        problem: String.raw`y=${n}x,\quad y=x^2`,
        steps: [
          String.raw`${n}x=x^2\Rightarrow x=0,\ ${n}`,
          String.raw`S=\left[\frac{${n}x^2}{2}-\frac{x^3}{3}\right]_0^${n}`,
        ],
        answer: String.raw`S=\frac{${n ** 3}}6`,
        diagram: { kind: "intersection", values: [n, 1] },
      }),
    },
  ],
  [
    {
      chapter: 27,
      title: "Правило произведения и перестановки",
      rule: "Если для каждого первого выбора доступно одинаковое число вторых, перемножь количества вариантов. При упорядочении разных объектов выбор на каждом шаге уменьшается на один.",
      identity: String.raw`n!=n(n-1)\cdots 1`,
      note: "Перестановки учитывают порядок и используют каждый объект ровно один раз.",
      goal: "Сколько способов расположить разные книги в ряд",
      variant: (n) => ({
        problem: String.raw`N=${n}`,
        steps: [
          String.raw`N!=${n}\cdot(${n - 1})!`,
          String.raw`${n}\cdot${fact(n - 1)}`,
        ],
        answer: String.raw`${fact(n)}`,
        diagram: { kind: "factorial", values: [n] },
      }),
    },
    {
      chapter: 27,
      title: "Сочетания без повторений",
      rule: "Сначала выбери два объекта с учётом порядка. Каждая неупорядоченная пара встречается дважды, поэтому раздели результат на два.",
      identity: String.raw`\binom nk=\frac{n!}{k!(n-k)!},\quad 0\le k\le n`,
      note: "Если у участников разные роли, перестановка участников меняет результат.",
      goal: "Сколько разных пар можно составить",
      variant: (n) => ({
        problem: String.raw`N=${n}`,
        steps: [
          String.raw`N(N-1)=${n}\cdot${n - 1}`,
          String.raw`\binom{${n}}2=${n * (n - 1)}/2`,
        ],
        answer: String.raw`${(n * (n - 1)) / 2}`,
        diagram: { kind: "pairs", values: [n] },
      }),
    },
    {
      chapter: 28,
      title: "Независимые события",
      rule: "Если наступление одного события не меняет вероятность другого, вероятность их совместного наступления равна произведению вероятностей.",
      identity: String.raw`P(A\cap B)=P(A)P(B)`,
      note: "Проверь независимость. При выборе без возвращения вероятности могут меняться.",
      goal: "Найди вероятность двух независимых успехов",
      variant: (n) => ({
        problem: String.raw`P(A)=\frac{${n}}{10},\quad P(B)=\frac12`,
        steps: [
          String.raw`P(A\cap B)=\frac{${n}}{10}\cdot\frac12`,
          String.raw`\frac{${n}\cdot1}{10\cdot2}`,
        ],
        answer: String.raw`\frac{${n}}{20}`,
        diagram: { kind: "fraction", values: [n, 20] },
      }),
    },
  ],
  [
    {
      chapter: 37,
      title: "Объём прямой призмы",
      rule: "Параллельные основания призмы равны. Объём равен произведению площади основания на расстояние между плоскостями оснований.",
      identity: String.raw`V=S_0h`,
      note: "У прямой призмы боковое ребро равно высоте.",
      goal: "Вычисли объём призмы с квадратным основанием",
      variant: (n) => ({
        problem: String.raw`a=${n},\ h=4`,
        steps: [String.raw`S_0=${n}^2=${n * n}`, String.raw`V=${n * n}\cdot4`],
        answer: String.raw`V=${4 * n * n}`,
        diagram: { kind: "box", values: [n, n, 4] },
      }),
    },
    {
      chapter: 37,
      title: "Полная поверхность призмы",
      rule: "Развёртка боковой поверхности прямой призмы составлена из прямоугольников одной высоты. Их суммарная ширина равна периметру основания.",
      identity: String.raw`S=2S_0+P_0h`,
      note: "К боковой поверхности прибавь площади обоих оснований.",
      goal: "Найди площадь поверхности прямой призмы с квадратным основанием",
      variant: (n) => ({
        problem: String.raw`a=3,\ h=${n}`,
        steps: [String.raw`S_0=9,\quad P_0=12`, String.raw`S=18+12\cdot${n}`],
        answer: String.raw`S=${18 + 12 * n}`,
        diagram: { kind: "box", values: [3, 3, n] },
      }),
    },
  ],
  [
    {
      chapter: 38,
      title: "Объём пирамиды",
      rule: "Пирамида занимает треть объёма призмы с таким же основанием и высотой. Высота соединяет вершину с плоскостью основания по перпендикуляру.",
      identity: String.raw`V=\tfrac13 S_0h`,
      note: "Высоту боковой грани нельзя подставлять вместо высоты пирамиды.",
      goal: "Вычисли объём пирамиды с квадратным основанием",
      variant: (n) => ({
        problem: String.raw`a=${n},\ h=6`,
        steps: [String.raw`S_0=${n * n}`, String.raw`V=${n * n}\cdot6/3`],
        answer: String.raw`V=${2 * n * n}`,
        diagram: { kind: "pyramid", values: [n, 6] },
      }),
    },
    {
      chapter: 38,
      title: "Апофема и боковая поверхность",
      rule: "Апофема правильной пирамиды является высотой бокового треугольника. Сложение площадей граней даёт половину произведения периметра основания на апофему.",
      identity: String.raw`S_L=\tfrac12 P_0l`,
      note: "Формула с одной апофемой применима, если все боковые грани имеют одинаковые высоты.",
      goal: "Найди боковую площадь правильной четырёхугольной пирамиды",
      variant: (n) => ({
        problem: String.raw`a=2,\ l=${n}`,
        steps: [String.raw`P_0=4\cdot2=8`, String.raw`S_L=8\cdot${n}/2`],
        answer: String.raw`S_L=${4 * n}`,
        diagram: { kind: "pyramid", values: [2, Math.sqrt(n * n - 1)] },
      }),
    },
  ],
  [
    {
      chapter: 39,
      title: "Цилиндр и его развёртка",
      rule: "Боковая поверхность прямого кругового цилиндра разворачивается в прямоугольник. Его стороны равны длине окружности основания и высоте цилиндра.",
      identity: String.raw`S_L=2\pi rh,\quad V=\pi r^2h`,
      note: "Полная поверхность включает ещё два круга.",
      goal: "Найди объём и боковую площадь цилиндра",
      variant: (n) => ({
        problem: String.raw`r=${n},\ h=3`,
        steps: [
          String.raw`S_0=${n * n}\pi,\quad C=${2 * n}\pi`,
          String.raw`V=3S_0,\quad S_L=3C`,
        ],
        answer: String.raw`V=${3 * n * n}\pi,\ S_L=${6 * n}\pi`,
        diagram: { kind: "cylinder", values: [n, 3] },
      }),
    },
    {
      chapter: 40,
      title: "Конус и образующая",
      rule: "В осевом сечении прямого кругового конуса высота, радиус и образующая образуют прямоугольный треугольник. Объём составляет треть объёма соответствующего цилиндра.",
      identity: String.raw`l^2=r^2+h^2,\quad S_L=\pi rl,\quad V=\pi r^2h/3`,
      note: "Образующую используют для площади, а высоту для объёма.",
      goal: "Вычисли образующую и объём конуса",
      variant: (n) => ({
        problem: String.raw`r=${3 * n},\ h=${4 * n}`,
        steps: [
          String.raw`l=\sqrt{${9 * n * n}+${16 * n * n}}=${5 * n}`,
          String.raw`V=\pi\cdot${9 * n * n}\cdot${4 * n}/3`,
        ],
        answer: String.raw`l=${5 * n},\quad V=${12 * n ** 3}\pi`,
        diagram: { kind: "cone", values: [3 * n, 4 * n] },
      }),
    },
  ],
  [
    {
      chapter: 41,
      title: "Площадь сферы",
      rule: "Сфера образована точками на одинаковом расстоянии от центра. Её площадь в четыре раза больше площади большого круга.",
      identity: String.raw`S=4\pi r^2`,
      note: "При увеличении радиуса вдвое площадь возрастает в четыре раза.",
      goal: "Найди площадь сферы",
      variant: (n) => ({
        problem: String.raw`d=${2 * n}`,
        steps: [String.raw`r=${2 * n}/2=${n}`, String.raw`S=4\pi\cdot${n * n}`],
        answer: String.raw`S=${4 * n * n}\pi`,
        diagram: { kind: "sphere", values: [n] },
      }),
    },
    {
      chapter: 41,
      title: "Объём шара",
      rule: "Шар содержит сферу и всё пространство внутри неё. При одинаковом увеличении всех трёх измерений объём меняется пропорционально кубу радиуса.",
      identity: String.raw`V=\tfrac43\pi r^3`,
      note: "Шар занимает две трети объёма описанного вокруг него цилиндра.",
      goal: "Вычисли объём шара",
      variant: (n) => ({
        problem: String.raw`r=${n}`,
        steps: [
          String.raw`r^3=${n ** 3}`,
          String.raw`V=\tfrac43\pi\cdot${n ** 3}`,
        ],
        answer: String.raw`V=\frac{${4 * n ** 3}\pi}3`,
        diagram: { kind: "sphere", values: [n] },
      }),
    },
    {
      chapter: 41,
      title: "Сечение шара плоскостью",
      rule: "Сечение шара плоскостью является кругом. Радиус шара, расстояние до секущей плоскости и радиус сечения образуют прямоугольный треугольник.",
      identity: String.raw`r^2=R^2-d^2,\quad 0\le d\le R`,
      note: "Чем дальше плоскость от центра, тем меньше радиус сечения.",
      goal: "Найди радиус сечения шара",
      variant: (n) => ({
        problem: String.raw`R=${5 * n},\ d=${3 * n}`,
        steps: [
          String.raw`r^2=${25 * n * n}-${9 * n * n}`,
          String.raw`r=\sqrt{${16 * n * n}}`,
        ],
        answer: String.raw`r=${4 * n}`,
        diagram: { kind: "slice", values: [5 * n, 3 * n] },
      }),
    },
  ],
];
export const syllabus = [
  grade5,
  grade6,
  grade7,
  grade8,
  grade9,
  grade10,
  grade11,
];
export type DiagramKind =
  | "sum"
  | "segment"
  | "fraction"
  | "line"
  | "bars"
  | "angle"
  | "rect"
  | "polygon"
  | "box"
  | "inverse"
  | "circle"
  | "vector"
  | "parallel"
  | "poly"
  | "lines"
  | "transversal"
  | "angles"
  | "interval"
  | "twins"
  | "tangent"
  | "inscribed"
  | "hole"
  | "hyperbola"
  | "exp"
  | "sqrt"
  | "trap"
  | "rhombus"
  | "similar"
  | "right"
  | "ray"
  | "intersection"
  | "sequence"
  | "orbit"
  | "vectors"
  | "sas"
  | "sector"
  | "power"
  | "absolute"
  | "radical"
  | "unit"
  | "sine"
  | "double"
  | "tangentLine"
  | "product"
  | "section"
  | "diagonal"
  | "vectors3"
  | "log"
  | "area"
  | "factorial"
  | "pairs"
  | "pyramid"
  | "cylinder"
  | "cone"
  | "sphere"
  | "slice";
