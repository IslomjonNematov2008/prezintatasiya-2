import {
  PresentationSlide,
  QuizQuestion,
  TheoryModule,
  VideoLesson,
  WorkedExample,
} from '../types/math';

export const theoryModules: TheoryModule[] = [
  {
    id: 'partial',
    number: '01',
    title: {
      uz: 'Eng sodda kasrlarni integrallash',
      ru: 'Интегрирование простейших дробей',
      en: 'Integration of Partial Fractions',
    },
    subtitle: {
      uz: "To'g'ri ratsional kasrlarni 4 ta elementar turga ajratish va integrallash",
      ru: 'Разложение правильных рациональных дробей на 4 элементарных типа',
      en: 'Decomposing proper rational functions into 4 canonical elementary forms',
    },
    summary: {
      uz: "Har qanday ratsional funksiya $R(x) = \\frac{P_n(x)}{Q_m(x)}$ ni integrallashdan avval, agar $n \\ge m$ bo'lsa, ko'phadlarni bo'lish orqali butun qism va to'g'ri kasr ajratiladi. So'ngra maxraj chiziqli va keltirilmaydigan kvadrat ko'paytuvchilarga yoyiladi.",
      ru: 'Перед интегрированием рациональной дроби $R(x) = \\frac{P_n(x)}{Q_m(x)}$ при $n \\ge m$ выделяют целую часть делением многочленов. Затем знаменатель раскладывается на линейные и неприводимые квадратные множители.',
      en: 'Before integrating a rational function $R(x) = \\frac{P_n(x)}{Q_m(x)}$, if $\\deg P \\ge \\deg Q$, polynomial long division extracts the polynomial part. The denominator is then factored into linear and irreducible quadratic factors.',
    },
    keyRuleTitle: {
      uz: "Noma'lum koeffitsiyentlar usuli",
      ru: 'Метод неопределённых коэффициентов',
      en: 'Method of Undetermined Coefficients',
    },
    keyRuleText: {
      uz: "To'g'ri ratsional kasrning maxrajidagi har bir $(x-a)^k$ ko'paytuvchiga $k$ ta oddiy kasr, har bir $(x^2+px+q)^r$ ($p^2-4q<0$) ko'paytuvchiga esa $r$ ta chiziqli suratli kasr mos keladi.",
      ru: 'Каждому множителю $(x-a)^k$ в знаменателе соответствует сумма $k$ простейших дробей I–II типа, а каждому $(x^2+px+q)^r$ ($p^2-4q<0$) — сумма $r$ дробей III–IV типа.',
      en: 'Each repeated linear factor $(x-a)^k$ generates $k$ Type I–II fractions, while each irreducible quadratic factor $(x^2+px+q)^r$ ($p^2-4q<0$) generates $r$ Type III–IV fractions.',
    },
    formulas: [
      {
        id: 'pf-1',
        label: {
          uz: 'I tur eng sodda kasr',
          ru: 'Простейшая дробь I типа',
          en: 'Type I Partial Fraction',
        },
        latex: '\\int \\frac{A}{x - a}\\,dx = A\\ln|x - a| + C',
        note: {
          uz: "Bir karrali haqiqiy ildizga mos logarifmik yechim.",
          ru: 'Логарифмическое интегрирование для простого действительного корня.',
          en: 'Direct logarithmic integration for a simple real root.',
        },
      },
      {
        id: 'pf-2',
        label: {
          uz: 'II tur eng sodda kasr ($k \\ge 2$)',
          ru: 'Простейшая дробь II типа ($k \\ge 2$)',
          en: 'Type II Partial Fraction ($k \\ge 2$)',
        },
        latex: '\\int \\frac{A}{(x - a)^k}\\,dx = \\frac{A}{(1 - k)(x - a)^{k - 1}} + C',
        note: {
          uz: "Daraja ko'paytuvchisi $k \\ge 2$ bo'lganda darajali funksiya hosil bo'ladi.",
          ru: 'При кратности $k \\ge 2$ интеграл сводится к степенной функции.',
          en: 'Repeated real roots ($k \\ge 2$) integrate to rational power terms.',
        },
      },
      {
        id: 'pf-3',
        label: {
          uz: 'III tur ($p^2 - 4q < 0$)',
          ru: 'Простейшая дробь III типа ($p^2 - 4q < 0$)',
          en: 'Type III Fraction ($p^2 - 4q < 0$)',
        },
        latex:
          '\\int \\frac{Mx + N}{x^2 + px + q}\\,dx = \\frac{M}{2}\\ln(x^2 + px + q) + \\frac{2N - Mp}{\\sqrt{4q - p^2}}\\arctan\\frac{2x + p}{\\sqrt{4q - p^2}} + C',
        note: {
          uz: "Suratda maxraj hosilasini ajratish va to'la kvadratga keltirish orqali yechiladi.",
          ru: 'Решается выделением производной знаменателя и дополнением до полного квадрата.',
          en: 'Solved by extracting the denominator derivative and completing the square.',
        },
      },
      {
        id: 'pf-4',
        label: {
          uz: 'IV tur ($k \\ge 2, p^2 - 4q < 0$)',
          ru: 'Простейшая дробь IV типа ($k \\ge 2$)',
          en: 'Type IV Fraction ($k \\ge 2$)',
        },
        latex:
          'I_k = \\int \\frac{dt}{(t^2 + m^2)^k} = \\frac{t}{2m^2(k-1)(t^2+m^2)^{k-1}} + \\frac{2k - 3}{2m^2(k - 1)}I_{k - 1}',
        note: {
          uz: "Rekurrent formula yordamida daraja bosqichma-bosqich $k=1$ gacha tushiriladi.",
          ru: 'Рекуррентная формула последовательно понижает степень знаменателя до $k=1$.',
          en: 'Reduction formula lowers the exponent iteratively down to $k=1$.',
        },
      },
    ],
    algorithmSteps: [
      {
        uz: "1. Agar kasr noto'g'ri bo'lsa ($\\deg P \\ge \\deg Q$), ko'phadni ko'phadga burchak usulida bo'lib, butun qismini ajrating.",
        ru: '1. Если дробь неправильная ($\\deg P \\ge \\deg Q$), выделите целую часть делением многочленов.',
        en: '1. If improper ($\\deg P \\ge \\deg Q$), perform polynomial long division to extract the quotient.',
      },
      {
        uz: "2. Maxraj $Q(x)$ ni haqiqiy koeffitsiyentli chiziqli $(x-a)^k$ va kvadrat $(x^2+px+q)^r$ ko'paytuvchilarga ajrating.",
        ru: '2. Разложите знаменатель $Q(x)$ на действительные линейные $(x-a)^k$ и неприводимые квадратные множители.',
        en: '2. Factor $Q(x)$ over $\\mathbb{R}$ into linear $(x-a)^k$ and irreducible quadratic $(x^2+px+q)^r$ factors.',
      },
      {
        uz: "3. Umumiy maxrajga keltirib, noma'lum koeffitsiyentlar $A, B, M, N$ ni $x$ ning bir xil darajalari yoki ildiz qiymatlari orqali toping.",
        ru: '3. Приведите к общему знаменателю и найдите коэффициенты $A, B, M, N$ методом частных значений или приравнивания степеней.',
        en: '3. Clear denominators and solve for $A, B, M, N$ via strategic substitution or equating polynomial coefficients.',
      },
      {
        uz: "4. Hosil bo'lgan I–IV turdagi eng sodda kasrlarning har birini jadval formulalari bilan integrallang.",
        ru: '4. Проинтегрируйте каждую полученную простейшую дробь I–IV типов.',
        en: '4. Integrate each resulting Type I–IV partial fraction term individually.',
      },
    ],
  },
  {
    id: 'trig',
    number: '02',
    title: {
      uz: 'Trigonometrik funksiyalarni integrallash',
      ru: 'Интегрирование тригонометрических функций',
      en: 'Integration of Trigonometric Functions',
    },
    subtitle: {
      uz: 'Universal Veyershtrass almashtirishi va maxsus trigonometrik holatlar',
      ru: 'Универсальная подстановка Вейерштрасса и частные тригонометрические случаи',
      en: 'Universal Weierstrass substitution and specialized trigonometric reductions',
    },
    summary: {
      uz: "$\\int R(\\sin x, \\cos x)\\,dx$ ko'rinishidagi har qanday integral universal $t = \\tan\\frac{x}{2}$ almashtirishi orqali ratsional kasr integraliga keltiriladi. Biroq simmetriya mavjud bo'lganda $t = \\sin x$, $t = \\cos x$ yoki $t = \\tan x$ ancha qisqa yo'l beradi.",
      ru: 'Любой интеграл вида $\\int R(\\sin x, \\cos x)\\,dx$ сводится к интегралу от рациональной дроби универсальной подстановкой $t = \\operatorname{tg}\\frac{x}{2}$. При наличии чётности или нечётности эффективнее частные подстановки.',
      en: 'Any integral of the form $\\int R(\\sin x, \\cos x)\\,dx$ reduces to a rational integral via $t = \\tan\\frac{x}{2}$. When parity symmetries exist, $t = \\sin x$, $t = \\cos x$, or $t = \\tan x$ yields much faster solutions.',
    },
    keyRuleTitle: {
      uz: 'Universal trigonometrik almashtirish',
      ru: 'Универсальная тригонометрическая подстановка',
      en: 'Universal Trigonometric Substitution',
    },
    keyRuleText: {
      uz: "$t = \\tan\\frac{x}{2}$ ($-\\pi < x < \\pi$) almashtirish yordamida $\\sin x$, $\\cos x$ va $dx$ lar $t$ ning ratsional funksiyalari sifatida ifodalanadi.",
      ru: 'Подстановка $t = \\operatorname{tg}\\frac{x}{2}$ ($-\\pi < x < \\pi$) рационализирует $\\sin x$, $\\cos x$ и дифференциал $dx$.',
      en: 'Setting $t = \\tan\\frac{x}{2}$ ($-\\pi < x < \\pi$) converts $\\sin x$, $\\cos x$, and $dx$ purely into rational functions of $t$.',
    },
    formulas: [
      {
        id: 'tr-1',
        label: {
          uz: 'Universal almashtirish ($t = \\tan\\frac{x}{2}$)',
          ru: 'Универсальная подстановка ($t = \\operatorname{tg}\\frac{x}{2}$)',
          en: 'Weierstrass Substitution ($t = \\tan\\frac{x}{2}$)',
        },
        latex: '\\sin x = \\frac{2t}{1+t^2}, \\quad \\cos x = \\frac{1-t^2}{1+t^2}, \\quad dx = \\frac{2\\,dt}{1+t^2}',
        note: {
          uz: "Har qanday $R(\\sin x, \\cos x)$ ratsional funksiyani integrallashga yaroqli.",
          ru: 'Работает для любой рациональной функции от $\\sin x$ и $\\cos x$.',
          en: 'Guaranteed to rationalize any rational combination of $\\sin x$ and $\\cos x$.',
        },
      },
      {
        id: 'tr-2',
        label: {
          uz: 'Juft simmetriya holi ($t = \\tan x$)',
          ru: 'Случай чётности ($t = \\operatorname{tg} x$)',
          en: 'Even Parity Case ($t = \\tan x$)',
        },
        latex: 'R(-\\sin x, -\\cos x) = R(\\sin x, \\cos x) \\implies t = \\tan x,\\quad dx = \\frac{dt}{1+t^2}',
        note: {
          uz: "$\\sin^2 x = \\frac{t^2}{1+t^2}$, $\\cos^2 x = \\frac{1}{1+t^2}$ bo'lgani uchun daraja ikki barobar kamayadi.",
          ru: 'Даёт вдвое меньшую степень многочленов по сравнению с $t = \\operatorname{tg}\\frac{x}{2}$.',
          en: 'Produces half the polynomial degree compared to the half-angle substitution.',
        },
      },
      {
        id: 'tr-3',
        label: {
          uz: 'Darajani pasaytirish formulalari',
          ru: 'Формулы понижения степени',
          en: 'Power-Reduction Identities',
        },
        latex: '\\sin^2 x = \\frac{1 - \\cos 2x}{2}, \\qquad \\cos^2 x = \\frac{1 + \\cos 2x}{2}',
        note: {
          uz: "$\\int \\sin^m x \\cos^n x\\,dx$ da $m$ va $n$ ikkalasi ham juft bo'lganda qo'llanadi.",
          ru: 'Применяется в $\\int \\sin^m x \\cos^n x\\,dx$, когда оба показателя чётные.',
          en: 'Essential for $\\int \\sin^m x \\cos^n x\\,dx$ when both exponents $m, n$ are even.',
        },
      },
      {
        id: 'tr-4',
        label: {
          uz: "Ko'paytmani yig'indiga o'tkazish",
          ru: 'Преобразование произведения в сумму',
          en: 'Product-to-Sum Identities',
        },
        latex: '\\sin\\alpha\\cos\\beta = \\frac{1}{2}\\big[\\sin(\\alpha+\\beta) + \\sin(\\alpha-\\beta)\\big]',
        note: {
          uz: "Turli chastotali $\\sin mx \\cos nx$ ko'rinishidagi signallarni integrallashda ishlatiladi.",
          ru: 'Используется при интегрировании произведений гармоник с разными частотами.',
          en: 'Used when integrating harmonic products of different frequencies $\\sin mx \\cos nx$.',
        },
      },
    ],
    algorithmSteps: [
      {
        uz: "1. $R(-\\sin x, \\cos x) = -R(\\sin x, \\cos x)$ bo'lsa ($\\sin x$ ga nisbatan toq), $t = \\cos x$ belgilang.",
        ru: '1. Если $R(-\\sin x, \\cos x) = -R(\\sin x, \\cos x)$ (нечётность по синусу), положите $t = \\cos x$.',
        en: '1. If odd in $\\sin x$, i.e. $R(-\\sin x, \\cos x) = -R(\\sin x, \\cos x)$, substitute $t = \\cos x$.',
      },
      {
        uz: "2. $R(\\sin x, -\\cos x) = -R(\\sin x, \\cos x)$ bo'lsa ($\\cos x$ ga nisbatan toq), $t = \\sin x$ belgilang.",
        ru: '2. Если $R(\\sin x, -\\cos x) = -R(\\sin x, \\cos x)$ (нечётность по косинусу), положите $t = \\sin x$.',
        en: '2. If odd in $\\cos x$, i.e. $R(\\sin x, -\\cos x) = -R(\\sin x, \\cos x)$, substitute $t = \\sin x$.',
      },
      {
        uz: "3. $R(-\\sin x, -\\cos x) = R(\\sin x, \\cos x)$ bo'lsa, $t = \\tan x$ eng qulay usuldir.",
        ru: '3. Если $R(-\\sin x, -\\cos x) = R(\\sin x, \\cos x)$, используйте $t = \\operatorname{tg} x$.',
        en: '3. If invariant under $(\\sin x, \\cos x) \\mapsto (-\\sin x, -\\cos x)$, use $t = \\tan x$.',
      },
      {
        uz: "4. Yuqoridagi simmetriyalar bajarilmasa, universal $t = \\tan\\frac{x}{2}$ almashtirishini qo'llang.",
        ru: '4. В общем случае без симметрии применяйте универсальную подстановку $t = \\operatorname{tg}\\frac{x}{2}$.',
        en: '4. When no special symmetry holds, apply the universal $t = \\tan\\frac{x}{2}$ substitution.',
      },
    ],
  },
  {
    id: 'irrational',
    number: '03',
    title: {
      uz: 'Irratsional funksiyalarni integrallash',
      ru: 'Интегрирование иррациональных функций',
      en: 'Integration of Irrational Functions',
    },
    subtitle: {
      uz: 'Kasr darajalar, trigonometrik almashtirishlar, Eyler va Chebishev usullari',
      ru: 'Дробно-линейные радикалы, тригонометрические и подстановки Эйлера',
      en: 'Rationalizing radicals via power, trigonometric, and Euler substitutions',
    },
    summary: {
      uz: "Irratsional funksiyalarni integrallashning bosh g'oyasi — ildiz ostidagi ifodadan qutuladigan o'zgaruvchi almashtirish tanlab, integralni ratsional yoki trigonometrik ko'rinishga olib kelishdir.",
      ru: 'Главная идея интегрирования иррациональных выражений — подобрать рационализирующую замену переменной, устраняющую радикалы.',
      en: 'The core strategy for irrational integrals is choosing a substitution that eliminates radicals, reducing the integral to a rational or trigonometric one.',
    },
    keyRuleTitle: {
      uz: 'Asosiy ratsionalizatsiya turlari',
      ru: 'Основные типы рационализации',
      en: 'Core Radical Elimination Schemes',
    },
    keyRuleText: {
      uz: "Chiziqli-kasr ildizlar uchun $t^k = \\frac{ax+b}{cx+d}$, kvadrat ildiz $\\sqrt{ax^2+bx+c}$ uchun esa trigonometrik yoki Eyler almashtirishlari qo'llanadi.",
      ru: 'Для дробно-линейных радикалов применяют $t^k = \\frac{ax+b}{cx+d}$, а для $\\sqrt{ax^2+bx+c}$ — тригонометрические или подстановки Эйлера.',
      en: 'Fractional-linear radicals use $t^k = \\frac{ax+b}{cx+d}$, while quadratic radicals $\\sqrt{ax^2+bx+c}$ use trigonometric or Euler substitutions.',
    },
    formulas: [
      {
        id: 'ir-1',
        label: {
          uz: 'Chiziqli-kasr irratsionallik',
          ru: 'Дробно-линейная иррациональность',
          en: 'Linear-Fractional Radicals',
        },
        latex: '\\left(\\frac{ax + b}{cx + d}\\right)^{1/k} = t \\implies \\text{EKUK}(n_1, n_2, \\dots) = k',
        note: {
          uz: "Barcha kasr ko'rsatkichlarning eng kichik umumiy karralisi $k$ olinadi.",
          ru: 'Показатель $k$ выбирается как НОК знаменателей всех дробных степеней.',
          en: 'Choose $k$ as the least common multiple (LCM) of all radical indices.',
        },
      },
      {
        id: 'ir-2',
        label: {
          uz: 'Trigonometrik almashtirishlar',
          ru: 'Тригонометрические подстановки',
          en: 'Trigonometric Substitutions',
        },
        latex:
          '\\sqrt{a^2-x^2}:\\ x = a\\sin t; \\quad \\sqrt{a^2+x^2}:\\ x = a\\tan t; \\quad \\sqrt{x^2-a^2}:\\ x = \\frac{a}{\\cos t}',
        note: {
          uz: "To'la kvadratga keltirilgan $\\sqrt{\\pm x^2 \\pm a^2}$ ifodalarni darhol soddalashtiradi.",
          ru: 'Мгновенно упрощает квадратичные радикалы после выделения полного квадрата.',
          en: 'Directly eliminates square roots of $a^2 \\pm x^2$ and $x^2 - a^2$.',
        },
      },
      {
        id: 'ir-3',
        label: {
          uz: 'Eyler almashtirishlari (I va II)',
          ru: 'Подстановки Эйлера (I и II)',
          en: 'Euler Substitutions (1st & 2nd)',
        },
        latex:
          'a > 0:\\ \\sqrt{ax^2+bx+c} = t \\pm \\sqrt{a}\\,x; \\qquad c > 0:\\ \\sqrt{ax^2+bx+c} = xt \\pm \\sqrt{c}',
        note: {
          uz: "Diskriminant musbat ($ax^2+bx+c = a(x-x_1)(x-x_2)$) bo'lsa, III Eyler: $\\sqrt{\\dots} = t(x-x_1)$.",
          ru: 'При действительных корнях применима III подстановка Эйлера: $\\sqrt{ax^2+bx+c} = t(x - x_1)$.',
          en: 'When real roots exist, Euler’s 3rd substitution sets $\\sqrt{ax^2+bx+c} = t(x - x_1)$.',
        },
      },
      {
        id: 'ir-4',
        label: {
          uz: 'Chebishev binom differensiali teoremasi',
          ru: 'Теорема Чебышёва о биномиальных дифференциалах',
          en: 'Chebyshev Binomial Differential Theorem',
        },
        latex:
          '\\int x^m(a + bx^n)^p\\,dx \\text{ — integrallanadi, agar } p\\in\\mathbb{Z},\\ \\frac{m+1}{n}\\in\\mathbb{Z} \\text{ yoki } \\frac{m+1}{n}+p\\in\\mathbb{Z}',
        note: {
          uz: "Elementar funksiyalarda integrallanish sharti (1853-yil, P.L. Chebishev).",
          ru: 'Критерий интегрируемости в элементарных функциях (П. Л. Чебышёв).',
          en: 'Exact criterion for integrability in elementary functions (P. L. Chebyshev).',
        },
      },
    ],
    algorithmSteps: [
      {
        uz: "1. $x^{p/q}$ ko'rinishidagi bir nechta ildizlar bo'lsa, $x = t^k$ ($k = \\text{EKUK}(q_1, q_2, \\dots)$) almashtirishini bajaring.",
        ru: '1. При наличии разных корней $\\sqrt[q_i]{x}$ сделайте замену $x = t^k$, где $k = \\text{НОК}(q_1, q_2, \\dots)$.',
        en: '1. For multiple fractional powers of $x$, substitute $x = t^k$ with $k = \\operatorname{lcm}(q_1, q_2, \\dots)$.',
      },
      {
        uz: "2. $\\sqrt{ax^2+bx+c}$ uchhadda avval to'la kvadrat ajrating: $a(x + \\frac{b}{2a})^2 + \\Delta$.",
        ru: '2. Под знаком $\\sqrt{ax^2+bx+c}$ сначала выделите полный квадрат.',
        en: '2. Complete the square inside $\\sqrt{ax^2+bx+c}$ to obtain $\\pm u^2 \\pm m^2$.',
      },
      {
        uz: "3. Kvadrat ildiz turi bo'yicha mos trigonometrik ($a\\sin t$, $a\\tan t$, $a/\\cos t$) yoki Eyler almashtirishini tanlang.",
        ru: '3. Выберите тригонометрическую замену или подходящую подстановку Эйлера.',
        en: '3. Apply the matching trigonometric substitution or Euler substitution to rationalize.',
      },
      {
        uz: "4. Topilgan javobda $t$ o'rniga dastlabki $x$ o'zgaruvchiga to'g'ri burchakli uchburchak yordamida qayting.",
        ru: '4. Выполните обратную замену от $t$ к исходной переменной $x$.',
        en: '4. Back-substitute from $t$ to $x$ using right-triangle identities.',
      },
    ],
  },
];

export const workedExamples: WorkedExample[] = [
  {
    id: 'ex-p1',
    category: 'partial',
    difficulty: 'basic',
    title: {
      uz: "I tur eng sodda kasrlarga ajratish",
      ru: 'Разложение на простейшие дроби I типа',
      en: 'Basic Type I Partial Fraction Decomposition',
    },
    problemLatex: '\\int \\frac{dx}{x^2 - 9}',
    finalAnswerLatex: '\\frac{1}{6}\\ln\\left|\\frac{x - 3}{x + 3}\\right| + C',
    hint: {
      uz: "Maxrajni $x^2 - 9 = (x-3)(x+3)$ ko'rinishida ko'paytuvchilarga ajratib, $\\frac{A}{x-3} + \\frac{B}{x+3}$ shaklida yozing.",
      ru: 'Разложите знаменатель $x^2 - 9 = (x-3)(x+3)$ и представьте дробь как $\\frac{A}{x-3} + \\frac{B}{x+3}$.',
      en: 'Factor $x^2 - 9 = (x-3)(x+3)$ and write the integrand as $\\frac{A}{x-3} + \\frac{B}{x+3}$.',
    },
    steps: [
      {
        title: {
          uz: 'Maxrajni yoyish va noma’lum koeffitsiyentlar',
          ru: 'Разложение знаменателя и запись коэффициентов',
          en: 'Factor denominator & set up decomposition',
        },
        latex: '\\frac{1}{x^2 - 9} = \\frac{1}{(x - 3)(x + 3)} = \\frac{A}{x - 3} + \\frac{B}{x + 3}',
        explanation: {
          uz: 'Maxraj ikki xil haqiqiy ildizga ega ($x_1 = 3, x_2 = -3$), shuning uchun ikkita I tur kasr yig‘indisiga ajraladi.',
          ru: 'Знаменатель имеет два простых действительных корня, поэтому раскладывается на две дроби I типа.',
          en: 'Two distinct real roots yield a sum of two Type I partial fractions.',
        },
      },
      {
        title: {
          uz: 'Koeffitsiyentlarni topish',
          ru: 'Нахождение коэффициентов $A$ и $B$',
          en: 'Solve for $A$ and $B$',
        },
        latex: '1 = A(x + 3) + B(x - 3) \\implies \\begin{cases} x = 3: & 1 = 6A \\Rightarrow A = \\frac{1}{6} \\\\ x = -3: & 1 = -6B \\Rightarrow B = -\\frac{1}{6} \\end{cases}',
        explanation: {
          uz: 'Ildiz qiymatlarini qo‘yish orqali $A = \\frac{1}{6}$ va $B = -\\frac{1}{6}$ darhol topiladi.',
          ru: 'Подстановка корней сразу даёт $A = \\frac{1}{6}$ и $B = -\\frac{1}{6}$.',
          en: 'Evaluating at the roots immediately determines $A = \\frac{1}{6}$ and $B = -\\frac{1}{6}$.',
        },
      },
      {
        title: {
          uz: 'Integrallash va soddalashtirish',
          ru: 'Интегрирование и упрощение',
          en: 'Integrate and combine logarithms',
        },
        latex: '\\int \\left(\\frac{1/6}{x - 3} - \\frac{1/6}{x + 3}\\right)dx = \\frac{1}{6}\\big(\\ln|x - 3| - \\ln|x + 3|\\big) + C = \\frac{1}{6}\\ln\\left|\\frac{x - 3}{x + 3}\\right| + C',
        explanation: {
          uz: 'Logarifmlar ayirmasi xossasidan foydalanib yakuniy ixcham javob olinadi.',
          ru: 'Используем свойство разности логарифмов для компактной записи ответа.',
          en: 'Combine the logarithmic terms using $\\ln u - \\ln v = \\ln(u/v)$.',
        },
      },
    ],
  },
  {
    id: 'ex-p2',
    category: 'partial',
    difficulty: 'intermediate',
    title: {
      uz: "Noto'g'ri ratsional kasrni integrallash",
      ru: 'Интегрирование неправильной рациональной дроби',
      en: 'Integrating an Improper Rational Function',
    },
    problemLatex: '\\int \\frac{x^3 + 2}{x^2 - x}\\,dx',
    finalAnswerLatex: '\\frac{x^2}{2} + x - 2\\ln|x| + 3\\ln|x - 1| + C',
    hint: {
      uz: "Surat darajasi (3) maxraj darajasidan (2) katta. Avval ko'phadlarni bo'ling.",
      ru: 'Степень числителя (3) больше степени знаменателя (2). Сначала выделите целую часть.',
      en: 'Degree of numerator (3) exceeds denominator (2). Perform polynomial long division first.',
    },
    steps: [
      {
        title: {
          uz: 'Butun qismni ajratish',
          ru: 'Выделение целой части',
          en: 'Polynomial long division',
        },
        latex: '\\frac{x^3 + 2}{x^2 - x} = x + 1 + \\frac{x + 2}{x(x - 1)}',
        explanation: {
          uz: '$x^3 + 2 = (x + 1)(x^2 - x) + (x + 2)$ ayniyatidan to‘g‘ri kasr qoldiq ajratildi.',
          ru: 'Из тождества $x^3 + 2 = (x + 1)(x^2 - x) + (x + 2)$ выделена правильная дробь.',
          en: 'Dividing $x^3 + 2$ by $x^2 - x$ yields quotient $x + 1$ and remainder $x + 2$.',
        },
      },
      {
        title: {
          uz: 'Qoldiq kasrni ajratish',
          ru: 'Разложение правильной дроби',
          en: 'Decompose proper remainder',
        },
        latex: '\\frac{x + 2}{x(x - 1)} = \\frac{A}{x} + \\frac{B}{x - 1} \\implies x + 2 = A(x - 1) + Bx \\implies A = -2,\\ B = 3',
        explanation: {
          uz: '$x = 0$ da $-A = 2 \\Rightarrow A = -2$; $x = 1$ da $B = 3$ bo‘ladi.',
          ru: 'При $x = 0$ получаем $A = -2$, а при $x = 1$ находим $B = 3$.',
          en: 'Setting $x = 0$ gives $A = -2$, and $x = 1$ gives $B = 3$.',
        },
      },
      {
        title: {
          uz: 'Hadma-had integrallash',
          ru: 'Почленное интегрирование',
          en: 'Term-by-term integration',
        },
        latex: '\\int \\left(x + 1 - \\frac{2}{x} + \\frac{3}{x - 1}\\right)dx = \\frac{x^2}{2} + x - 2\\ln|x| + 3\\ln|x - 1| + C',
        explanation: {
          uz: 'Har bir had jadval integrallari orqali bevosita hisoblanadi.',
          ru: 'Каждое слагаемое интегрируется по базовым табличным формулам.',
          en: 'Each decomposed term integrates directly using standard formulas.',
        },
      },
    ],
  },
  {
    id: 'ex-p3',
    category: 'partial',
    difficulty: 'advanced',
    title: {
      uz: 'III tur kasr (keltirilmaydigan kvadrat maxraj)',
      ru: 'Дробь III типа (неприводимый квадратный знаменатель)',
      en: 'Type III Fraction with Irreducible Quadratic',
    },
    problemLatex: '\\int \\frac{2x + 3}{x^2 + 2x + 5}\\,dx',
    finalAnswerLatex: '\\ln(x^2 + 2x + 5) + \\frac{1}{2}\\arctan\\left(\\frac{x + 1}{2}\\right) + C',
    hint: {
      uz: "Maxrajning diskriminanti $D = 4 - 20 < 0$. Suratda maxraj hosilasi $(2x + 2)$ ni ajrating.",
      ru: 'Дискриминант $D = 4 - 20 < 0$. Выделите в числителе производную знаменателя $2x + 2$.',
      en: 'Since $D = 4 - 20 < 0$, split the numerator using the derivative $(x^2+2x+5)\' = 2x+2$.',
    },
    steps: [
      {
        title: {
          uz: 'Suratda hosilani ajratish',
          ru: 'Выделение производной в числителе',
          en: 'Extract denominator derivative in numerator',
        },
        latex: '\\int \\frac{2x + 3}{x^2 + 2x + 5}\\,dx = \\int \\frac{2x + 2}{x^2 + 2x + 5}\\,dx + \\int \\frac{dx}{x^2 + 2x + 5}',
        explanation: {
          uz: '$2x + 3 = (2x + 2) + 1$ shaklida ajratish integralni ikki sodda qismga bo‘ladi.',
          ru: 'Представление $2x + 3 = (2x + 2) + 1$ разделяет интеграл на логарифмическую и арктангенсную части.',
          en: 'Writing $2x + 3 = (2x + 2) + 1$ splits the integral into a log term and an arctan term.',
        },
      },
      {
        title: {
          uz: "Birinchi qism va to'la kvadrat",
          ru: 'Первый интеграл и выделение полного квадрата',
          en: 'Evaluate first integral & complete the square',
        },
        latex: '\\int \\frac{d(x^2 + 2x + 5)}{x^2 + 2x + 5} + \\int \\frac{dx}{(x + 1)^2 + 2^2}',
        explanation: {
          uz: '$x^2 + 2x + 5 = (x+1)^2 + 4$ ko‘rinishida to‘la kvadratga keltiriladi.',
          ru: 'В знаменателе второго интеграла выделяем полный квадрат: $(x+1)^2 + 2^2$.',
          en: 'Complete the square in the second denominator: $x^2 + 2x + 5 = (x+1)^2 + 2^2$.',
        },
      },
      {
        title: {
          uz: 'Yakuniy natija',
          ru: 'Итоговый результат',
          en: 'Final combined result',
        },
        latex: '\\ln(x^2 + 2x + 5) + \\frac{1}{2}\\arctan\\left(\\frac{x + 1}{2}\\right) + C',
        explanation: {
          uz: '$x^2+2x+5 > 0$ bo‘lgani uchun logarifm ostida modul belgisi shart emas.',
          ru: 'Так как $x^2 + 2x + 5 > 0$ для всех $x \\in \\mathbb{R}$, модуль можно опустить.',
          en: 'Because $x^2 + 2x + 5 > 0$ everywhere, absolute value bars are unnecessary.',
        },
      },
    ],
  },
  {
    id: 'ex-t1',
    category: 'trig',
    difficulty: 'basic',
    title: {
      uz: 'Toq darajali sinus va kosinus ko‘paytmasi',
      ru: 'Произведение синуса и косинуса с нечётной степенью',
      en: 'Product of Sine and Cosine (Odd Power)',
    },
    problemLatex: '\\int \\sin^3 x \\cos^2 x\\,dx',
    finalAnswerLatex: '\\frac{\\cos^5 x}{5} - \\frac{\\cos^3 x}{3} + C',
    hint: {
      uz: "$\\sin x$ darajasi toq (3) bo'lgani uchun bitta $\\sin x\\,dx$ ni differensial ostiga kiriting.",
      ru: 'Степень синуса нечётная, поэтому отделите $\\sin x\\,dx$ и сделайте замену $t = \\cos x$.',
      en: 'Since the power of $\\sin x$ is odd, peel off one $\\sin x$ and substitute $u = \\cos x$.',
    },
    steps: [
      {
        title: {
          uz: 'Trigonometrik ayniyat qo‘llash',
          ru: 'Применение основного тождества',
          en: 'Apply Pythagorean identity',
        },
        latex: '\\int \\sin^2 x \\cos^2 x \\sin x\\,dx = \\int (1 - \\cos^2 x)\\cos^2 x \\sin x\\,dx',
        explanation: {
          uz: '$\\sin^2 x = 1 - \\cos^2 x$ bilan almashtiramiz.',
          ru: 'Заменяем $\\sin^2 x = 1 - \\cos^2 x$.',
          en: 'Rewrite $\\sin^2 x = 1 - \\cos^2 x$ so everything else is in terms of $\\cos x$.',
        },
      },
      {
        title: {
          uz: '$u = \\cos x$ almashtirishi',
          ru: 'Подстановка $u = \\cos x$',
          en: 'Substitute $u = \\cos x$',
        },
        latex: 'u = \\cos x,\\ du = -\\sin x\\,dx \\implies -\\int (1 - u^2)u^2\\,du = \\int (u^4 - u^2)\\,du',
        explanation: {
          uz: 'Integral $u$ bo‘yicha oddiy ko‘phadga aylanadi.',
          ru: 'Интеграл сводится к обычному многочлену от переменной $u$.',
          en: 'The integral reduces to a clean polynomial in $u$.',
        },
      },
      {
        title: {
          uz: 'Integrallash va qayta almashtirish',
          ru: 'Интегрирование и обратная замена',
          en: 'Integrate and back-substitute',
        },
        latex: '\\frac{u^5}{5} - \\frac{u^3}{3} + C = \\frac{\\cos^5 x}{5} - \\frac{\\cos^3 x}{3} + C',
        explanation: {
          uz: '$u$ o‘rniga $\\cos x$ qo‘yilib yechim tugallanadi.',
          ru: 'Подставляем $u = \\cos x$ обратно.',
          en: 'Replace $u$ with $\\cos x$ to obtain the final antiderivative.',
        },
      },
    ],
  },
  {
    id: 'ex-t2',
    category: 'trig',
    difficulty: 'intermediate',
    title: {
      uz: 'Juft darajali trigonometrik ifoda',
      ru: 'Тригонометрическое произведение чётных степеней',
      en: 'Even-Power Trigonometric Product',
    },
    problemLatex: '\\int \\sin^2 x \\cos^2 x\\,dx',
    finalAnswerLatex: '\\frac{x}{8} - \\frac{\\sin 4x}{32} + C',
    hint: {
      uz: "Ikkilangan burchak formulasi $\\sin x \\cos x = \\frac{1}{2}\\sin 2x$ dan foydalaning.",
      ru: 'Используйте формулу синуса двойного угла: $\\sin x \\cos x = \\frac{1}{2}\\sin 2x$.',
      en: 'Use the double-angle identity $\\sin x \\cos x = \\frac{1}{2}\\sin 2x$ before reducing degree.',
    },
    steps: [
      {
        title: {
          uz: 'Ikkilangan burchakka o‘tish',
          ru: 'Свёртка по синусу двойного угла',
          en: 'Convert to double angle',
        },
        latex: '\\sin^2 x \\cos^2 x = (\\sin x \\cos x)^2 = \\frac{1}{4}\\sin^2 2x',
        explanation: {
          uz: 'Darajalarni birlashtirib $\\frac{1}{4}\\sin^2 2x$ ko‘rinishiga keltiramiz.',
          ru: 'Объединяем множители в квадрат синуса двойного угла.',
          en: 'Grouping $(\\sin x\\cos x)^2$ immediately simplifies the integrand.',
        },
      },
      {
        title: {
          uz: 'Darajani pasaytirish',
          ru: 'Понижение степени',
          en: 'Apply power reduction',
        },
        latex: '\\frac{1}{4} \\cdot \\frac{1 - \\cos 4x}{2} = \\frac{1}{8}(1 - \\cos 4x)',
        explanation: {
          uz: '$\\sin^2 2x = \\frac{1 - \\cos 4x}{2}$ formulasi qo‘llanadi.',
          ru: 'Применяем формулу понижения степени для $\\sin^2 2x$.',
          en: 'Apply $\\sin^2(2x) = \\frac{1 - \\cos 4x}{2}$.',
        },
      },
      {
        title: {
          uz: 'Integrallash',
          ru: 'Интегрирование',
          en: 'Evaluate integral',
        },
        latex: '\\frac{1}{8}\\int (1 - \\cos 4x)\\,dx = \\frac{1}{8}\\left(x - \\frac{\\sin 4x}{4}\\right) + C = \\frac{x}{8} - \\frac{\\sin 4x}{32} + C',
        explanation: {
          uz: '$\\cos 4x$ integrali $\\frac{\\sin 4x}{4}$ ga teng.',
          ru: 'Интеграл от $\\cos 4x$ равен $\\frac{\\sin 4x}{4}$.',
          en: 'Integrating term by term gives the final expression.',
        },
      },
    ],
  },
  {
    id: 'ex-t3',
    category: 'trig',
    difficulty: 'advanced',
    title: {
      uz: 'Universal almashtirish $t = \\tan\\frac{x}{2}$',
      ru: 'Универсальная подстановка $t = \\operatorname{tg}\\frac{x}{2}$',
      en: 'Universal Half-Angle Substitution',
    },
    problemLatex: '\\int \\frac{dx}{5 + 3\\cos x}',
    finalAnswerLatex: '\\frac{1}{2}\\arctan\\left(\\frac{1}{2}\\tan\\frac{x}{2}\\right) + C',
    hint: {
      uz: "Maxrajda chiziqli $\\cos x$ qatnashgani uchun $t = \\tan\\frac{x}{2}$ universal almashtirishini qo'llang.",
      ru: 'Поскольку знаменатель линейно зависит от $\\cos x$, примените подстановку $t = \\operatorname{tg}\\frac{x}{2}$.',
      en: 'Because the denominator is linear in $\\cos x$, apply $t = \\tan\\frac{x}{2}$.',
    },
    steps: [
      {
        title: {
          uz: 'Universal formulalarni qo‘yish',
          ru: 'Подстановка выражений для $\\cos x$ и $dx$',
          en: 'Substitute $\\cos x$ and $dx$ in terms of $t$',
        },
        latex: '\\cos x = \\frac{1 - t^2}{1 + t^2},\\quad dx = \\frac{2\\,dt}{1 + t^2} \\implies \\int \\frac{\\frac{2\\,dt}{1+t^2}}{5 + 3\\cdot\\frac{1-t^2}{1+t^2}}',
        explanation: {
          uz: 'Barcha trigonometrik ifodalar $t$ o‘zgaruvchisiga o‘tkaziladi.',
          ru: 'Переходим от тригонометрического интеграла к рациональному.',
          en: 'Replace $\\cos x$ and $dx$ with their rational $t$-expressions.',
        },
      },
      {
        title: {
          uz: 'Ratsional kasrni soddalashtirish',
          ru: 'Упрощение рациональной дроби',
          en: 'Simplify the rational integrand',
        },
        latex: '\\int \\frac{2\\,dt}{5(1 + t^2) + 3(1 - t^2)} = \\int \\frac{2\\,dt}{8 + 2t^2} = \\int \\frac{dt}{t^2 + 4}',
        explanation: {
          uz: 'Surat va maxrajdagi $(1+t^2)$ hamda 2 ko‘paytuvchilari qisqaradi.',
          ru: 'Множитель $(1+t^2)$ и общий коэффициент 2 сокращаются.',
          en: 'The $(1+t^2)$ factors cancel and dividing by 2 leaves $\\frac{1}{t^2+4}$.',
        },
      },
      {
        title: {
          uz: 'Arktangens integrali va javob',
          ru: 'Табличный интеграл и обратная замена',
          en: 'Integrate to arctangent and back-substitute',
        },
        latex: '\\frac{1}{2}\\arctan\\frac{t}{2} + C = \\frac{1}{2}\\arctan\\left(\\frac{1}{2}\\tan\\frac{x}{2}\\right) + C',
        explanation: {
          uz: '$\\int \\frac{dt}{t^2 + a^2} = \\frac{1}{a}\\arctan\\frac{t}{a}$ formulasidan foydalanildi ($a=2$).',
          ru: 'Использован табличный интеграл $\\int \\frac{dt}{t^2 + 2^2}$ и подставлено $t = \\operatorname{tg}\\frac{x}{2}$.',
          en: 'Using $\\int \\frac{dt}{t^2+2^2} = \\frac{1}{2}\\arctan(t/2)$ and $t = \\tan(x/2)$ completes the proof.',
        },
      },
    ],
  },
  {
    id: 'ex-i1',
    category: 'irrational',
    difficulty: 'basic',
    title: {
      uz: 'Har xil darajali ildizlarni ratsionallashtirish',
      ru: 'Рационализация различных корней от $x$',
      en: 'Rationalizing Multiple Fractional Powers',
    },
    problemLatex: '\\int \\frac{dx}{\\sqrt{x} + \\sqrt[3]{x}}',
    finalAnswerLatex: '2\\sqrt{x} - 3\\sqrt[3]{x} + 6\\sqrt[6]{x} - 6\\ln(\\sqrt[6]{x} + 1) + C',
    hint: {
      uz: "2 va 3 ko'rsatkichlarining EKUK i 6 ga teng: $x = t^6$ almashtirishini bajaring.",
      ru: 'НОК показателей 2 и 3 равен 6. Используйте замену $x = t^6$.',
      en: 'The LCM of root indices 2 and 3 is 6, so substitute $x = t^6$.',
    },
    steps: [
      {
        title: {
          uz: '$x = t^6$ almashtirishi',
          ru: 'Замена $x = t^6$',
          en: 'Substitute $x = t^6$',
        },
        latex: 'x = t^6,\\ dx = 6t^5\\,dt,\\ \\sqrt{x} = t^3,\\ \\sqrt[3]{x} = t^2 \\implies \\int \\frac{6t^5\\,dt}{t^3 + t^2} = 6\\int \\frac{t^3\\,dt}{t + 1}',
        explanation: {
          uz: 'Maxrajdan $t^2$ chiqarilib qisqartiriladi, noto‘g‘ri ratsional kasr qoladi.',
          ru: 'Сокращаем на $t^2$ и получаем неправильную рациональную дробь.',
          en: 'Canceling $t^2$ yields an improper rational fraction in $t$.',
        },
      },
      {
        title: {
          uz: 'Ko‘phadni bo‘lish',
          ru: 'Деление многочлена $t^3$ на $t + 1$',
          en: 'Polynomial division',
        },
        latex: '\\frac{t^3}{t + 1} = \\frac{(t^3 + 1) - 1}{t + 1} = t^2 - t + 1 - \\frac{1}{t + 1}',
        explanation: {
          uz: 'Kublar yig‘indisi $t^3 + 1 = (t+1)(t^2 - t + 1)$ formulasi bo‘lishni tezlashtiradi.',
          ru: 'Разложение суммы кубов $t^3 + 1$ мгновенно выделяет целую часть.',
          en: 'Using $t^3 + 1 = (t+1)(t^2-t+1)$ quickly isolates the remainder.',
        },
      },
      {
        title: {
          uz: 'Integrallash va $t = \\sqrt[6]{x}$ ga qaytish',
          ru: 'Интегрирование и возврат к $x$',
          en: 'Integrate and return to $x$',
        },
        latex: '6\\left(\\frac{t^3}{3} - \\frac{t^2}{2} + t - \\ln|t + 1|\\right) + C = 2\\sqrt{x} - 3\\sqrt[3]{x} + 6\\sqrt[6]{x} - 6\\ln(\\sqrt[6]{x} + 1) + C',
        explanation: {
          uz: '$t = \\sqrt[6]{x} \\ge 0$ bo‘lgani uchun $t+1 > 0$.',
          ru: 'Так как $t = \\sqrt[6]{x} \\ge 0$, выражение $t + 1$ всегда положительно.',
          en: 'Since $t = \\sqrt[6]{x} \\ge 0$, $t+1$ is strictly positive.',
        },
      },
    ],
  },
  {
    id: 'ex-i2',
    category: 'irrational',
    difficulty: 'intermediate',
    title: {
      uz: 'Kvadrat ildiz uchun trigonometrik almashtirish',
      ru: 'Тригонометрическая подстановка для квадратного корня',
      en: 'Trigonometric Substitution for $\\sqrt{a^2 - x^2}$',
    },
    problemLatex: '\\int \\frac{dx}{x^2\\sqrt{9 - x^2}}',
    finalAnswerLatex: '-\\frac{\\sqrt{9 - x^2}}{9x} + C',
    hint: {
      uz: "$\\sqrt{9 - x^2}$ ifodasi uchun $x = 3\\sin t$ ($-\\frac{\\pi}{2} < t < \\frac{\\pi}{2}$) almashtirishini qo'llang.",
      ru: 'Для радикала $\\sqrt{9 - x^2}$ примените подстановку $x = 3\\sin t$.',
      en: 'For $\\sqrt{9 - x^2}$, substitute $x = 3\\sin t$ ($-\\frac{\\pi}{2} < t < \\frac{\\pi}{2}$).',
    },
    steps: [
      {
        title: {
          uz: '$x = 3\\sin t$ almashtirish',
          ru: 'Введение новой переменной $x = 3\\sin t$',
          en: 'Apply $x = 3\\sin t$',
        },
        latex: 'x = 3\\sin t,\\quad dx = 3\\cos t\\,dt,\\quad \\sqrt{9 - x^2} = 3\\cos t',
        explanation: {
          uz: 'To‘g‘ri burchakli uchburchakda gipotenuza $3$, qarshi katet $x$, yopishgan katet $\\sqrt{9-x^2}$ bo‘ladi.',
          ru: 'Радикал $\\sqrt{9 - 9\\sin^2 t}$ упрощается до $3\\cos t$.',
          en: 'In the reference triangle, hypotenuse is $3$, opposite is $x$, and adjacent is $\\sqrt{9-x^2}$.',
        },
      },
      {
        title: {
          uz: 'Trigonometrik integralni hisoblash',
          ru: 'Вычисление тригонометрического интеграла',
          en: 'Evaluate the resulting trig integral',
        },
        latex: '\\int \\frac{3\\cos t\\,dt}{9\\sin^2 t \\cdot 3\\cos t} = \\frac{1}{9}\\int \\frac{dt}{\\sin^2 t} = -\\frac{1}{9}\\cot t + C',
        explanation: {
          uz: '$3\\cos t$ qisqaradi va $\\int \\frac{dt}{\\sin^2 t} = -\\cot t$ jadval integrali qoladi.',
          ru: 'Множитель $3\\cos t$ сокращается, оставляя табличный интеграл от $\\frac{1}{\\sin^2 t}$.',
          en: 'Canceling $3\\cos t$ leaves the standard integral $\\int \\csc^2 t\\,dt = -\\cot t$.',
        },
      },
      {
        title: {
          uz: 'Uchburchak orqali $x$ ga qaytish',
          ru: 'Возврат к переменной $x$',
          en: 'Back-substitute via right triangle',
        },
        latex: '\\cot t = \\frac{\\cos t}{\\sin t} = \\frac{\\sqrt{9 - x^2}/3}{x/3} = \\frac{\\sqrt{9 - x^2}}{x} \\implies -\\frac{\\sqrt{9 - x^2}}{9x} + C',
        explanation: {
          uz: '$\\cot t$ qiymati orqali algebraik ko‘rinishdagi javob olinadi.',
          ru: 'Выражаем $\\operatorname{ctg} t$ через $x$ и получаем окончательный ответ.',
          en: 'Substituting $\\cot t = \\sqrt{9 - x^2}/x$ completes the integration.',
        },
      },
    ],
  },
  {
    id: 'ex-i3',
    category: 'irrational',
    difficulty: 'advanced',
    title: {
      uz: 'I Eyler almashtirishi ($\\sqrt{x^2 + 1}$)',
      ru: 'Первая подстановка Эйлера ($\\sqrt{x^2 + 1}$)',
      en: 'First Euler Substitution ($\\sqrt{x^2 + 1}$)',
    },
    problemLatex: '\\int \\frac{dx}{x\\sqrt{x^2 + 1}}',
    finalAnswerLatex: '\\ln\\left|\\frac{\\sqrt{x^2 + 1} + x - 1}{\\sqrt{x^2 + 1} + x + 1}\\right| + C',
    hint: {
      uz: "$a = 1 > 0$ bo'lgani uchun I Eyler almashtirishini qo'llang: $\\sqrt{x^2 + 1} = t - x$.",
      ru: 'Так как коэффициент при $x^2$ положителен ($a=1$), используйте I подстановку Эйлера: $\\sqrt{x^2 + 1} = t - x$.',
      en: 'Since $a = 1 > 0$, apply Euler’s first substitution: $\\sqrt{x^2 + 1} = t - x$.',
    },
    steps: [
      {
        title: {
          uz: 'Eyler tenglamasidan $x$ va $dx$ ni topish',
          ru: 'Выражение $x$, $dx$ и радикала через $t$',
          en: 'Express $x$, $dx$, and radical in $t$',
        },
        latex: 'x^2 + 1 = (t - x)^2 = t^2 - 2tx + x^2 \\implies x = \\frac{t^2 - 1}{2t},\\quad dx = \\frac{t^2 + 1}{2t^2}\\,dt',
        explanation: {
          uz: 'Kvadrat had $x^2$ o‘zaro qisqarib, $x$ parametr $t$ ning ratsional funksiyasiga aylanadi.',
          ru: 'Слагаемые $x^2$ взаимно уничтожаются, выражая $x$ рационально через $t$.',
          en: 'The $x^2$ terms cancel, giving $x$ cleanly as a rational function of $t$.',
        },
      },
      {
        title: {
          uz: 'Integralga qo‘yish va qisqartirish',
          ru: 'Подстановка в интеграл и сокращение',
          en: 'Substitute and simplify',
        },
        latex: '\\sqrt{x^2 + 1} = t - \\frac{t^2 - 1}{2t} = \\frac{t^2 + 1}{2t} \\implies \\int \\frac{\\frac{t^2+1}{2t^2}\\,dt}{\\frac{t^2-1}{2t}\\cdot\\frac{t^2+1}{2t}} = \\int \\frac{2\\,dt}{t^2 - 1}',
        explanation: {
          uz: '$(t^2+1)$ va $2t^2$ ko‘paytuvchilari qisqarib, I tur sodda kasr hosil bo‘ladi.',
          ru: 'После сокращения получаем стандартный интеграл $\\int \\frac{2\\,dt}{t^2 - 1}$.',
          en: 'Canceling $(t^2+1)$ and $2t^2$ leaves the elementary integral $\\int \\frac{2\\,dt}{t^2-1}$.',
        },
      },
      {
        title: {
          uz: 'Integrallash va $t = x + \\sqrt{x^2 + 1}$ ga qaytish',
          ru: 'Интегрирование и обратная подстановка',
          en: 'Integrate and back-substitute $t$',
        },
        latex: '\\ln\\left|\\frac{t - 1}{t + 1}\\right| + C = \\ln\\left|\\frac{\\sqrt{x^2 + 1} + x - 1}{\\sqrt{x^2 + 1} + x + 1}\\right| + C',
        explanation: {
          uz: 'Eyler tenglamasidan $t = \\sqrt{x^2 + 1} + x$ ekanligini qo‘yamiz.',
          ru: 'Подставляя $t = x + \\sqrt{x^2 + 1}$, получаем окончательный ответ.',
          en: 'Replacing $t$ with $\\sqrt{x^2 + 1} + x$ yields the closed-form antiderivative.',
        },
      },
    ],
  },
];

export const videoLessons: VideoLesson[] = [
  {
    id: 'vid-1',
    category: 'partial',
    durationSec: 60,
    title: {
      uz: "1-dars: Eng sodda kasrlarning 4 turi va grafik ma'nosi",
      ru: 'Урок 1: 4 типа простейших дробей и их геометрический смысл',
      en: 'Lesson 1: The 4 Partial Fraction Types & Geometric Meaning',
    },
    description: {
      uz: "Ratsional kasrni bo'laklarga ajratish egri chiziq ostidagi yuzani qanday qilib logarifmik va arktangens sohalarga parchalashini jonli animatsiyada ko'ring.",
      ru: 'Наглядная анимация разбиения рациональной дроби на простейшие слагаемые и вычисления площади под кривой.',
      en: 'Animated walkthrough showing how rational decomposition splits area under curves into elementary logarithmic and arctangent parts.',
    },
    instructor: "Ne'matov Islomjon · 38-26",
    chapters: [
      {
        timeSec: 0,
        title: {
          uz: 'Ratsional kasrni tekshirish ($n < m$)',
          ru: 'Проверка правильности дроби ($n < m$)',
          en: 'Checking Proper Rationality ($n < m$)',
        },
        caption: {
          uz: "Agar surat darajasi maxrajnikidan kichik bo'lmasa, avval ko'phadlarni bo'lish orqali butun qism ajratiladi.",
          ru: 'Если степень числителя не меньше степени знаменателя, сначала выделяют целую часть делением.',
          en: 'If numerator degree equals or exceeds denominator degree, extract the polynomial quotient first.',
        },
        formulaLatex: 'R(x) = \\frac{P_n(x)}{Q_m(x)} = W(x) + \\frac{r(x)}{Q_m(x)}',
        visualType: 'partial_split',
      },
      {
        timeSec: 20,
        title: {
          uz: 'I va II tur kasrlar: Logarifm va daraja',
          ru: 'Дроби I и II типа: логарифм и степень',
          en: 'Types I & II: Logarithmic & Power Forms',
        },
        caption: {
          uz: "Haqiqiy ildizlar atrofida funksiya asimptotaga intiladi; har bir ildiz alohida elementar bo'lak beradi.",
          ru: 'Около действительных корней знаменателя возникают вертикальные асимптоты, а разложение разделяет их вклады.',
          en: 'Each real pole creates an asymptote; decomposition isolates every pole into an elementary term.',
        },
        formulaLatex: '\\frac{1}{x^2 - a^2} = \\frac{1}{2a}\\left(\\frac{1}{x - a} - \\frac{1}{x + a}\\right)',
        visualType: 'partial_split',
      },
      {
        timeSec: 40,
        title: {
          uz: 'III tur kasr: Diskriminant $D < 0$',
          ru: 'Дробь III типа: дискриминант $D < 0$',
          en: 'Type III: Irreducible Quadratics ($D < 0$)',
        },
        caption: {
          uz: "Maxrajning haqiqiy ildizi bo'lmaganda, egri chiziq silliq qo'ng'iroqsimon bo'ladi va integral arktangens hamda logarifm beradi.",
          ru: 'При отсутствии действительных корней кривая непрерывна, а интеграл даёт сумму логарифма и арктангенса.',
          en: 'With no real poles, the curve stays continuous and integrates to a logarithm plus an arctangent.',
        },
        formulaLatex: '\\int \\frac{Mx + N}{x^2 + px + q}\\,dx \\to \\ln(\\dots) + \\arctan(\\dots)',
        visualType: 'partial_quadratic',
      },
    ],
  },
  {
    id: 'vid-2',
    category: 'partial',
    durationSec: 60,
    title: {
      uz: "2-dars: Noma'lum koeffitsiyentlar va Ostrogradskiy usuli",
      ru: 'Урок 2: Метод неопределённых коэффициентов и формула Остроградского',
      en: 'Lesson 2: Undetermined Coefficients & Ostrogradsky Method',
    },
    description: {
      uz: "Takrorlanuvchi ildizlar va murakkab maxrajlarda koeffitsiyentlarni xatosiz topish texnikasi.",
      ru: 'Техника быстрого нахождения коэффициентов при кратных корнях знаменателя.',
      en: 'Fast coefficient-solving techniques when denominator roots have multiplicity greater than one.',
    },
    instructor: "Ne'matov Islomjon · 38-26",
    chapters: [
      {
        timeSec: 0,
        title: {
          uz: 'Takrorlanuvchi chiziqli ko‘paytuvchi',
          ru: 'Кратные линейные множители',
          en: 'Repeated Linear Factors',
        },
        caption: {
          uz: "$(x-a)^k$ ko'paytuvchisi uchun 1 dan $k$ gacha barcha darajalar yig'indisi yoziladi.",
          ru: 'Для множителя $(x-a)^k$ записывается сумма дробей со степенями от $1$ до $k$.',
          en: 'A factor $(x-a)^k$ requires all powers from $1$ up to $k$ in the decomposition.',
        },
        formulaLatex: '\\frac{P(x)}{(x-a)^3} = \\frac{A_1}{x-a} + \\frac{A_2}{(x-a)^2} + \\frac{A_3}{(x-a)^3}',
        visualType: 'partial_split',
      },
      {
        timeSec: 25,
        title: {
          uz: 'Maxsus nuqtalar va koeffitsiyentlar tizimi',
          ru: 'Метод частных значений',
          en: 'Strategic Evaluation & Coefficient Matching',
        },
        caption: {
          uz: "Ildiz nuqtalarini qo'yib birinchi koeffitsiyentlarni toping, qolganlarini esa $x^n$ koeffitsiyentlarini tenglashtirib aniqlang.",
          ru: 'Комбинация подстановки корней и сравнения коэффициентов при старших степенях ускоряет расчёт.',
          en: 'Combine root evaluation with highest-degree coefficient matching for rapid solving.',
        },
        formulaLatex: 'P(x) = \\sum A_i Q_i(x) \\implies \\text{coeff}(x^k)_{\\text{left}} = \\text{coeff}(x^k)_{\\text{right}}',
        visualType: 'partial_quadratic',
      },
      {
        timeSec: 45,
        title: {
          uz: 'IV tur kasr uchun rekurrent bog‘lanish',
          ru: 'Понижение степени для дроби IV типа',
          en: 'Reduction Step for Type IV',
        },
        caption: {
          uz: "Daraja $k \\ge 2$ bo'lgan kvadrat maxrajda bo'laklab integrallash rekurrent formulasini beradi.",
          ru: 'Интегрирование по частям позволяет снизить степень $(t^2+m^2)^k$ на единицу за шаг.',
          en: 'Integration by parts lowers the exponent of $(t^2+m^2)^k$ by one at each iteration.',
        },
        formulaLatex: 'I_k = \\frac{t}{2m^2(k-1)(t^2+m^2)^{k-1}} + \\frac{2k-3}{2m^2(k-1)}I_{k-1}',
        visualType: 'partial_quadratic',
      },
    ],
  },
  {
    id: 'vid-3',
    category: 'trig',
    durationSec: 60,
    title: {
      uz: '3-dars: Trigonometrik integrallar va Veyershtrass almashtirishi',
      ru: 'Урок 3: Тригонометрические интегралы и подстановка Вейерштрасса',
      en: 'Lesson 3: Trig Integrals & Universal Weierstrass Substitution',
    },
    description: {
      uz: "$t = \\tan(x/2)$ yarim burchak almashtirishining birlik aylanadagi geometrik siri va tez usullar.",
      ru: 'Геометрический смысл подстановки $t = \\operatorname{tg}(x/2)$ на единичной окружности и быстрые критерии симметрии.',
      en: 'Geometric meaning of $t = \\tan(x/2)$ on the unit circle plus fast parity shortcuts.',
    },
    instructor: "Ne'matov Islomjon · 38-26",
    chapters: [
      {
        timeSec: 0,
        title: {
          uz: 'Birlik aylana va yarim burchak tangensi',
          ru: 'Единичная окружность и тангенс половинного угла',
          en: 'Unit Circle & Half-Angle Tangent',
        },
        caption: {
          uz: "Aylanadagi $(-1, 0)$ nuqtadan o'tuvchi to'g'ri chiziq burchak og'ishi $t = \\tan(x/2)$ orqali barcha nuqtalarni ratsionallashtiradi.",
          ru: 'Прямая через точку $(-1, 0)$ с наклоном $t = \\operatorname{tg}(x/2)$ рационально параметризует единичную окружность.',
          en: 'A secant line from $(-1, 0)$ with slope $t = \\tan(x/2)$ rationally parameterizes every point on the unit circle.',
        },
        formulaLatex: '\\sin x = \\frac{2t}{1+t^2},\\quad \\cos x = \\frac{1-t^2}{1+t^2},\\quad dx = \\frac{2\\,dt}{1+t^2}',
        visualType: 'trig_universal',
      },
      {
        timeSec: 25,
        title: {
          uz: 'Simmetriya tekshiruvi: $t=\\sin x$, $\\cos x$, $\\tan x$',
          ru: 'Быстрая проверка чётности',
          en: 'Parity Check Shortcuts',
        },
        caption: {
          uz: "Universal almashtirishdan oldin doimo toq-juftlikni tekshiring — bu hisoblash hajmini 2–3 barobar qisqartiradi.",
          ru: 'Перед универсальной заменой проверьте симметрию: это уменьшает степень многочленов вдвое.',
          en: 'Always test parity before using $t = \\tan(x/2)$; parity shortcuts cut algebra in half.',
        },
        formulaLatex: 'R(-\\sin x, -\\cos x) = R(\\sin x, \\cos x) \\implies t = \\tan x',
        visualType: 'trig_universal',
      },
      {
        timeSec: 45,
        title: {
          uz: 'Gidroenergetikada garmonik tebranishlar',
          ru: 'Гармонические колебания в гидроэнергетике',
          en: 'Harmonic Signals in Hydropower',
        },
        caption: {
          uz: "O'zgaruvchan tok generatorlari quvvatini o'rtachalashda $\\int \\sin^2(\\omega t)\\,dt$ integrali bevosita qo'llanadi.",
          ru: 'При расчёте средней мощности гидрогенератора используется интеграл от $\\sin^2(\\omega t)$.',
          en: 'Averaging AC power in hydro-generators relies directly on integrating $\\sin^2(\\omega t)$.',
        },
        formulaLatex: 'P_{\\text{avg}} = \\frac{1}{T}\\int_0^T U_m I_m \\sin^2(\\omega t)\\,dt = \\frac{U_m I_m}{2}',
        visualType: 'trig_universal',
      },
    ],
  },
  {
    id: 'vid-4',
    category: 'irrational',
    durationSec: 60,
    title: {
      uz: '4-dars: Irratsional funksiyalar — uchburchak va Eyler usuli',
      ru: 'Урок 4: Иррациональные функции — метод треугольника и Эйлера',
      en: 'Lesson 4: Irrational Functions — Triangles & Euler Method',
    },
    description: {
      uz: "$\\sqrt{a^2-x^2}$ ildizini to'g'ri burchakli uchburchak orqali yechish va Eyler almashtirishlarining geometrik talqini.",
      ru: 'Геометрический смысл тригонометрических подстановок и выбор правильной подстановки Эйлера.',
      en: 'Right-triangle geometry for quadratic radicals and how Euler substitutions rationalize hyperbolas and circles.',
    },
    instructor: "Ne'matov Islomjon · 38-26",
    chapters: [
      {
        timeSec: 0,
        title: {
          uz: 'EKUK usuli bilan kasr darajalarni yo‘qotish',
          ru: 'Исключение дробных степеней через НОК',
          en: 'Eliminating Fractional Powers with LCM',
        },
        caption: {
          uz: "Ildiz ko'rsatkichlarining eng kichik umumiy karralisi $k$ tanlanganda barcha ildizlar butun darajaga aylanadi.",
          ru: 'Выбор $x = t^k$, где $k$ — НОК показателей корней, превращает подынтегральную функцию в рациональную.',
          en: 'Substituting $x = t^k$ where $k = \\operatorname{lcm}(q_i)$ converts all roots into integer powers.',
        },
        formulaLatex: '\\sqrt{x},\\ \\sqrt[3]{x} \\xrightarrow{x = t^6} t^3,\\ t^2',
        visualType: 'irrational_triangle',
      },
      {
        timeSec: 22,
        title: {
          uz: 'To‘g‘ri burchakli uchburchak va $\\sqrt{a^2 - x^2}$',
          ru: 'Прямоугольный треугольник и $\\sqrt{a^2 - x^2}$',
          en: 'Right Triangle Geometry for $\\sqrt{a^2 - x^2}$',
        },
        caption: {
          uz: "$x = a\\sin t$ tanlanganda Pifagor teoremasi bo'yicha ikkinchi katet aynan $\\sqrt{a^2 - x^2} = a\\cos t$ ga teng bo'ladi.",
          ru: 'При $x = a\\sin t$ второй катет по теореме Пифагора автоматически равен $\\sqrt{a^2 - x^2} = a\\cos t$.',
          en: 'Setting $x = a\\sin t$ makes the adjacent leg equal $\\sqrt{a^2-x^2} = a\\cos t$ by Pythagoras.',
        },
        formulaLatex: 'x = a\\sin t \\implies \\sqrt{a^2 - x^2} = a\\cos t,\\quad dx = a\\cos t\\,dt',
        visualType: 'irrational_triangle',
      },
      {
        timeSec: 44,
        title: {
          uz: 'Eyler almashtirishlarini tanlash mezoni',
          ru: 'Выбор подстановки Эйлера',
          en: 'Selecting the Right Euler Substitution',
        },
        caption: {
          uz: "$a>0$ bo'lsa I Eyler, $c>0$ bo'lsa II Eyler, haqiqiy ildizlar $x_1, x_2$ bo'lsa III Eyler almashtirishi qo'llanadi.",
          ru: 'При $a>0$ используют I подстановку, при $c>0$ — II, а при действительных корнях — III подстановку Эйлера.',
          en: 'Use Euler I when $a>0$, Euler II when $c>0$, and Euler III when the quadratic has real roots.',
        },
        formulaLatex: '\\sqrt{ax^2 + bx + c} = t - \\sqrt{a}\\,x \\quad (a > 0)',
        visualType: 'irrational_triangle',
      },
    ],
  },
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q-1',
    category: 'partial',
    question: {
      uz: "Quyidagi to'g'ri ratsional kasrning eng sodda kasrlarga to'g'ri yoyilmasini ko'rsating:",
      ru: 'Укажите правильное разложение следующей рациональной дроби на простейшие:',
      en: 'Select the correct partial fraction decomposition form for:',
    },
    questionLatex: '\\frac{3x + 1}{(x - 1)(x + 2)^2}',
    options: [
      { latex: '\\frac{A}{x - 1} + \\frac{B}{x + 2} + \\frac{C}{(x + 2)^2}' },
      { latex: '\\frac{A}{x - 1} + \\frac{Bx + C}{(x + 2)^2}' },
      { latex: '\\frac{A}{x - 1} + \\frac{B}{(x + 2)^2}' },
      { latex: '\\frac{Ax + B}{x - 1} + \\frac{C}{x + 2}' },
    ],
    correctIndex: 0,
    explanation: {
      uz: "2-karrali chiziqli $(x+2)^2$ ko'paytuvchiga $\\frac{B}{x+2} + \\frac{C}{(x+2)^2}$ ko'rinishida ikkita kasr mos keladi.",
      ru: 'Кратному линейному множителю $(x+2)^2$ соответствуют две дроби с показателями 1 и 2.',
      en: 'A repeated linear factor $(x+2)^2$ requires both $(x+2)$ and $(x+2)^2$ denominators with constant numerators.',
    },
    explanationLatex: '\\frac{3x + 1}{(x - 1)(x + 2)^2} = \\frac{A}{x - 1} + \\frac{B}{x + 2} + \\frac{C}{(x + 2)^2}',
  },
  {
    id: 'q-2',
    category: 'partial',
    question: {
      uz: 'Quyidagi aniqmas integralning qiymati nimaga teng?',
      ru: 'Чему равен следующий неопределённый интеграл?',
      en: 'Evaluate the following indefinite integral:',
    },
    questionLatex: '\\int \\frac{dx}{x^2 - 4}',
    options: [
      { latex: '\\frac{1}{4}\\ln\\left|\\frac{x - 2}{x + 2}\\right| + C' },
      { latex: '\\frac{1}{2}\\ln\\left|\\frac{x - 2}{x + 2}\\right| + C' },
      { latex: '\\frac{1}{2}\\arctan\\frac{x}{2} + C' },
      { latex: '\\ln|x^2 - 4| + C' },
    ],
    correctIndex: 0,
    explanation: {
      uz: "Baland integral formulasiga ko'ra $\\int \\frac{dx}{x^2 - a^2} = \\frac{1}{2a}\\ln\\left|\\frac{x-a}{x+a}\\right| + C$. Bu yerda $a=2$, shuning uchun $\\frac{1}{2\\cdot 2} = \\frac{1}{4}$.",
      ru: 'По стандартной формуле $\\int \\frac{dx}{x^2 - a^2} = \\frac{1}{2a}\\ln\\left|\\frac{x-a}{x+a}\\right| + C$ при $a = 2$ получаем коэффициент $\\frac{1}{4}$.',
      en: 'Using $\\int \\frac{dx}{x^2-a^2} = \\frac{1}{2a}\\ln\\left|\\frac{x-a}{x+a}\\right|+C$ with $a=2$ yields $\\frac{1}{4}$.',
    },
    explanationLatex: '\\frac{1}{x^2 - 4} = \\frac{1}{4}\\left(\\frac{1}{x - 2} - \\frac{1}{x + 2}\\right)',
  },
  {
    id: 'q-3',
    category: 'partial',
    question: {
      uz: "Agar ratsional kasrda surat darajasi maxraj darajasidan katta yoki teng bo'lsa ($\\deg P \\ge \\deg Q$), birinchi qadamda nima qilinadi?",
      ru: 'Что необходимо сделать на первом шаге, если степень числителя больше или равна степени знаменателя ($\\deg P \\ge \\deg Q$)?',
      en: 'If $\\deg P \\ge \\deg Q$ in a rational integrand $\\frac{P(x)}{Q(x)}$, what is the mandatory first step?',
    },
    options: [
      {
        text: {
          uz: "Ko'phadlarni bo'lib, butun qism va to'g'ri kasr ajratiladi",
          ru: 'Разделить многочлены и выделить целую часть',
          en: 'Perform polynomial long division to extract quotient + proper remainder',
        },
      },
      {
        text: {
          uz: "To'g'ridan-to'g'ri noma'lum koeffitsiyentlar yoziladi",
          ru: 'Сразу применить метод неопределённых коэффициентов',
          en: 'Immediately write partial fraction constants',
        },
      },
      {
        text: {
          uz: 'Maxraj hosilasiga ko‘paytiriladi',
          ru: 'Умножить на производную знаменателя',
          en: 'Multiply numerator by the denominator derivative',
        },
      },
      {
        text: {
          uz: '$t = \\tan(x/2)$ almashtirishi bajariladi',
          ru: 'Выполнить подстановку $t = \\operatorname{tg}(x/2)$',
          en: 'Apply $t = \\tan(x/2)$ substitution',
        },
      },
    ],
    correctIndex: 0,
    explanation: {
      uz: "Eng sodda kasrlarga yoyish teoremasi faqat to'g'ri ratsional kasrlar ($\\deg P < \\deg Q$) uchun o'rinlidir.",
      ru: 'Теорема о разложении на простейшие дроби справедлива только для правильных дробей ($\\deg P < \\deg Q$).',
      en: 'Partial fraction decomposition applies strictly to proper rational functions where $\\deg P < \\deg Q$.',
    },
    explanationLatex: '\\frac{P(x)}{Q(x)} = W(x) + \\frac{r(x)}{Q(x)},\\quad \\deg r < \\deg Q',
  },
  {
    id: 'q-4',
    category: 'partial',
    question: {
      uz: 'III tur kasrni integrallash natijasida qanday funksiyalar yig‘indisi hosil bo‘ladi?',
      ru: 'Какие функции получаются при интегрировании простейшей дроби III типа?',
      en: 'Integrating a Type III partial fraction ($p^2 - 4q < 0$) produces a combination of:',
    },
    questionLatex: '\\int \\frac{Mx + N}{x^2 + px + q}\\,dx \\quad (p^2 - 4q < 0)',
    options: [
      {
        text: {
          uz: 'Logarifm va arktangens funksiyalari',
          ru: 'Натуральный логарифм и арктангенс',
          en: 'Natural logarithm and arctangent',
        },
      },
      {
        text: {
          uz: 'Faqat darajali funksiya',
          ru: 'Только степенная функция',
          en: 'Only rational power terms',
        },
      },
      {
        text: {
          uz: 'Sinus va kosinus',
          ru: 'Синус и косинус',
          en: 'Sine and cosine',
        },
      },
      {
        text: {
          uz: 'Arksinus va eksponenta',
          ru: 'Арксинус и экспонента',
          en: 'Arcsine and exponential',
        },
      },
    ],
    correctIndex: 0,
    explanation: {
      uz: "Suratda maxraj hosilasi ajratilganda $\\ln(x^2+px+q)$ hosil bo'ladi, qolgan o'zgarmas qism esa to'la kvadrat orqali $\\arctan$ beradi.",
      ru: 'Выделение производной даёт логарифм, а оставшаяся константа со знаменателем — арктангенс.',
      en: 'The derivative piece gives $\\ln(x^2+px+q)$ and the constant remainder gives $\\arctan$.',
    },
    explanationLatex: '\\frac{M}{2}\\ln(x^2+px+q) + C_1\\arctan\\frac{2x+p}{\\sqrt{4q-p^2}} + C',
  },
  {
    id: 'q-5',
    category: 'trig',
    question: {
      uz: "Universal almashtirish $t = \\tan\\frac{x}{2}$ da $\\cos x$ nimaga teng bo'ladi?",
      ru: 'Чему равен $\\cos x$ при универсальной подстановке $t = \\operatorname{tg}\\frac{x}{2}$?',
      en: 'Under the universal substitution $t = \\tan\\frac{x}{2}$, $\\cos x$ equals:',
    },
    options: [
      { latex: '\\frac{1 - t^2}{1 + t^2}' },
      { latex: '\\frac{2t}{1 + t^2}' },
      { latex: '\\frac{1 + t^2}{1 - t^2}' },
      { latex: '\\frac{2t}{1 - t^2}' },
    ],
    correctIndex: 0,
    explanation: {
      uz: "$\\cos x = \\cos^2\\frac{x}{2} - \\sin^2\\frac{x}{2} = \\frac{1 - \\tan^2(x/2)}{1 + \\tan^2(x/2)} = \\frac{1 - t^2}{1 + t^2}$.",
      ru: 'Используя формулу косинуса двойного угла и деля на $\\cos^2(x/2) + \\sin^2(x/2)$, получаем $\\frac{1-t^2}{1+t^2}$.',
      en: 'Dividing $\\cos^2(x/2) - \\sin^2(x/2)$ by $\\cos^2(x/2) + \\sin^2(x/2)$ gives $\\frac{1-t^2}{1+t^2}$.',
    },
    explanationLatex: '\\sin x = \\frac{2t}{1+t^2},\\quad \\cos x = \\frac{1-t^2}{1+t^2},\\quad dx = \\frac{2\\,dt}{1+t^2}',
  },
  {
    id: 'q-6',
    category: 'trig',
    question: {
      uz: 'Quyidagi integral uchun eng qisqa va qulay almashtirish qaysi?',
      ru: 'Какая подстановка наиболее удобна и коротка для вычисления данного интеграла?',
      en: 'Which substitution is shortest and most efficient for:',
    },
    questionLatex: '\\int \\frac{dx}{\\sin^2 x + 4\\cos^2 x}',
    options: [
      { latex: 't = \\tan x' },
      { latex: 't = \\sin x' },
      { latex: 't = \\cos x' },
      { latex: 't = \\tan\\frac{x}{2}' },
    ],
    correctIndex: 0,
    explanation: {
      uz: "Maxrajda faqat $\\sin^2 x$ va $\\cos^2 x$ qatnashgani uchun $R(-\\sin x, -\\cos x) = R(\\sin x, \\cos x)$ sharti bajariladi, shuning uchun $t = \\tan x$ eng qulay.",
      ru: 'Функция чётная относительно одновременной смены знака синуса и косинуса, поэтому оптимальна замена $t = \\operatorname{tg} x$.',
      en: 'Since $R(-\\sin x, -\\cos x) = R(\\sin x, \\cos x)$, substituting $t = \\tan x$ directly yields $\\int \\frac{dt}{t^2 + 4}$.',
    },
    explanationLatex: '\\int \\frac{dx}{\\cos^2 x(\\tan^2 x + 4)} = \\int \\frac{dt}{t^2 + 4} = \\frac{1}{2}\\arctan\\frac{\\tan x}{2} + C',
  },
  {
    id: 'q-7',
    category: 'trig',
    question: {
      uz: '$\\int \\cos^3 x\\,dx$ integralini hisoblang:',
      ru: 'Вычислите интеграл $\\int \\cos^3 x\\,dx$:',
      en: 'Evaluate the integral $\\int \\cos^3 x\\,dx$:',
    },
    options: [
      { latex: '\\sin x - \\frac{\\sin^3 x}{3} + C' },
      { latex: '\\frac{\\cos^4 x}{4} + C' },
      { latex: '\\sin x + \\frac{\\sin^3 x}{3} + C' },
      { latex: '-\\sin x + \\frac{\\sin^3 x}{3} + C' },
    ],
    correctIndex: 0,
    explanation: {
      uz: "$\\int (1 - \\sin^2 x)\\cos x\\,dx = \\int (1 - u^2)\\,du = u - \\frac{u^3}{3} + C = \\sin x - \\frac{\\sin^3 x}{3} + C$.",
      ru: 'Отделяя $\\cos x\\,dx = d(\\sin x)$ и заменяя $\\cos^2 x = 1 - \\sin^2 x$, получаем $\\sin x - \\frac{\\sin^3 x}{3} + C$.',
      en: 'Write $\\cos^3 x = (1 - \\sin^2 x)\\cos x$ and let $u = \\sin x$ to obtain $\\sin x - \\frac{\\sin^3 x}{3} + C$.',
    },
    explanationLatex: '\\int (1 - \\sin^2 x)\\,d(\\sin x) = \\sin x - \\frac{\\sin^3 x}{3} + C',
  },
  {
    id: 'q-8',
    category: 'trig',
    question: {
      uz: '$\\int \\sin^2 x\\,dx$ integralining natijasi qaysi?',
      ru: 'Чему равен интеграл $\\int \\sin^2 x\\,dx$?',
      en: 'What is the antiderivative $\\int \\sin^2 x\\,dx$?',
    },
    options: [
      { latex: '\\frac{x}{2} - \\frac{\\sin 2x}{4} + C' },
      { latex: '\\frac{x}{2} + \\frac{\\sin 2x}{4} + C' },
      { latex: '\\frac{\\sin^3 x}{3} + C' },
      { latex: '-\\frac{\\cos 2x}{2} + C' },
    ],
    correctIndex: 0,
    explanation: {
      uz: "$\\sin^2 x = \\frac{1 - \\cos 2x}{2}$ darajani pasaytirish formulasidan foydalanib integrallaymiz.",
      ru: 'Применяем формулу понижения степени $\\sin^2 x = \\frac{1 - \\cos 2x}{2}$.',
      en: 'Using $\\sin^2 x = \\frac{1 - \\cos 2x}{2}$, integrating gives $\\frac{x}{2} - \\frac{\\sin 2x}{4} + C$.',
    },
    explanationLatex: '\\int \\frac{1 - \\cos 2x}{2}\\,dx = \\frac{x}{2} - \\frac{\\sin 2x}{4} + C',
  },
  {
    id: 'q-9',
    category: 'irrational',
    question: {
      uz: 'Quyidagi irratsional integralda ildizlardan qutulish uchun qanday almashtirish tanlanadi?',
      ru: 'Какую замену следует выбрать для рационализации следующего интеграла?',
      en: 'Which substitution rationalizes the following integral?',
    },
    questionLatex: '\\int \\frac{\\sqrt[4]{x}}{1 + \\sqrt{x}}\\,dx',
    options: [
      { latex: 'x = t^4' },
      { latex: 'x = t^2' },
      { latex: 'x = t^6' },
      { latex: 'x = 2\\sin t' },
    ],
    correctIndex: 0,
    explanation: {
      uz: "Ildiz ko'rsatkichlari 4 va 2 ning eng kichik umumiy karralisi $\\text{EKUK}(4, 2) = 4$ ga teng. Shuning uchun $x = t^4$.",
      ru: 'Наименьшее общее кратное показателей корней 4 и 2 равно 4, поэтому выбирается $x = t^4$.',
      en: 'Since $\\operatorname{lcm}(4, 2) = 4$, setting $x = t^4$ eliminates both radicals simultaneously.',
    },
    explanationLatex: 'x = t^4 \\implies \\sqrt[4]{x} = t,\\quad \\sqrt{x} = t^2,\\quad dx = 4t^3\\,dt',
  },
  {
    id: 'q-10',
    category: 'irrational',
    question: {
      uz: '$\\int \\sqrt{a^2 - x^2}\\,dx$ yoki $\\int \\frac{dx}{\\sqrt{a^2 - x^2}}$ ko‘rinishidagi integrallar uchun qaysi trigonometrik almashtirish qo‘llanadi?',
      ru: 'Какая тригонометрическая подстановка применяется для интегралов, содержащих $\\sqrt{a^2 - x^2}$?',
      en: 'Which trigonometric substitution eliminates $\\sqrt{a^2 - x^2}$?',
    },
    options: [
      { latex: 'x = a\\sin t' },
      { latex: 'x = a\\tan t' },
      { latex: 'x = \\frac{a}{\\cos t}' },
      { latex: 'x = a e^t' },
    ],
    correctIndex: 0,
    explanation: {
      uz: "$x = a\\sin t$ qo'yilganda $\\sqrt{a^2 - a^2\\sin^2 t} = a\\cos t$ ga aylanib, ildiz yo'qoladi.",
      ru: 'Подстановка $x = a\\sin t$ даёт $\\sqrt{a^2(1-\\sin^2 t)} = a\\cos t$.',
      en: 'Substituting $x = a\\sin t$ simplifies $\\sqrt{a^2 - a^2\\sin^2 t}$ to $a\\cos t$.',
    },
    explanationLatex: 'x = a\\sin t \\implies \\sqrt{a^2 - x^2} = a\\cos t',
  },
  {
    id: 'q-11',
    category: 'irrational',
    question: {
      uz: '$\\sqrt{x^2 + 4}$ ifodali integralda qaysi trigonometrik almashtirish ishlatiladi?',
      ru: 'Какая тригонометрическая подстановка используется для выражения $\\sqrt{x^2 + 4}$?',
      en: 'Which trigonometric substitution simplifies $\\sqrt{x^2 + 4}$?',
    },
    options: [
      { latex: 'x = 2\\tan t' },
      { latex: 'x = 2\\sin t' },
      { latex: 'x = 4\\cos t' },
      { latex: 'x = \\frac{2}{\\sin t}' },
    ],
    correctIndex: 0,
    explanation: {
      uz: "$\\sqrt{x^2 + a^2}$ ($a=2$) ko'rinishi uchun $x = 2\\tan t$ tanlanadi, chunki $1 + \\tan^2 t = \\frac{1}{\\cos^2 t}$.",
      ru: 'Для $\\sqrt{x^2 + 2^2}$ используется замена $x = 2\\operatorname{tg} t$, так как $1 + \\operatorname{tg}^2 t = \\sec^2 t$.',
      en: 'For $\\sqrt{x^2 + 2^2}$, use $x = 2\\tan t$ because $1 + \\tan^2 t = \\sec^2 t$.',
    },
    explanationLatex: '\\sqrt{4\\tan^2 t + 4} = \\frac{2}{|\\cos t|}',
  },
  {
    id: 'q-12',
    category: 'irrational',
    question: {
      uz: 'I Eyler almashtirishi $\\sqrt{ax^2 + bx + c} = t - \\sqrt{a}\\,x$ qachon qo‘llanadi?',
      ru: 'При каком условии применима первая подстановка Эйлера $\\sqrt{ax^2 + bx + c} = t - \\sqrt{a}\\,x$?',
      en: 'When is Euler’s first substitution $\\sqrt{ax^2 + bx + c} = t - \\sqrt{a}\\,x$ valid?',
    },
    options: [
      { latex: 'a > 0' },
      { latex: 'c > 0' },
      { latex: 'a < 0' },
      { latex: 'b^2 - 4ac < 0' },
    ],
    correctIndex: 0,
    explanation: {
      uz: "I Eyler almashtirishida $\\sqrt{a}$ haqiqiy son bo'lishi talab qilinadi, ya'ni $a > 0$ bo'lishi shart.",
      ru: 'Чтобы $\\sqrt{a}$ был действительным числом, необходимо условие $a > 0$.',
      en: 'For $\\sqrt{a}$ to be real, the leading coefficient $a$ must be strictly positive ($a > 0$).',
    },
    explanationLatex: 'a > 0 \\implies \\sqrt{ax^2+bx+c} = t \\pm \\sqrt{a}\\,x',
  },
];

export const presentationSlides: PresentationSlide[] = [
  {
    id: 'slide-1',
    slideNumber: '01',
    kind: 'cover',
    title: {
      uz: 'Eng sodda kasrlarni integrallash. Trigonometrik va irratsional funksiyalarni integrallash',
      ru: 'Интегрирование простейших дробей. Интегрирование тригонометрических и иррациональных функций',
      en: 'Integration of Partial Fractions, Trigonometric and Irrational Functions',
    },
    subtitle: {
      uz: "Andijon davlat texnika instituti · Elektroenergetika muhandisligi fakulteti · Gidroenergetika yo'nalishi · 38-26-guruh",
      ru: 'Андижанский государственный технический институт · Факультет электроэнергетики · Гидроэнергетика · Группа 38-26',
      en: 'Andijan State Technical Institute · Faculty of Electrical Power Engineering · Hydropower · Group 38-26',
    },
    visualKind: 'hero_curves',
  },
  {
    id: 'slide-2',
    slideNumber: '02',
    kind: 'outline',
    title: {
      uz: "Ma'ruza rejasi va asosiy maqsadlar",
      ru: 'План презентации и ключевые задачи',
      en: 'Presentation Outline & Core Objectives',
    },
    subtitle: {
      uz: "Oliy matematika · 15-mavzu bo'yicha tizimli yondashuv",
      ru: 'Высшая математика · Системный подход к теме №15',
      en: 'Higher Mathematics · Systematic Guide to Topic 15',
    },
    bullets: [
      {
        uz: "Ratsional kasrlarni butun qism va to'g'ri kasrga ajratish algoritmi",
        ru: 'Выделение целой части рациональной дроби и разложение на простейшие I–IV типов',
        en: 'Extracting polynomial parts and decomposing proper rational fractions (Types I–IV)',
      },
      {
        uz: "Noma'lum koeffitsiyentlar usuli va IV tur kasrlar uchun rekurrent formula",
        ru: 'Метод неопределённых коэффициентов и рекуррентные формулы понижения',
        en: 'Method of undetermined coefficients and reduction formulas for Type IV',
      },
      {
        uz: "Trigonometrik funksiyalar: juft-toq simmetriyalar va Veyershtrass universal almashtirishi",
        ru: 'Тригонометрические интегралы: критерии симметрии и подстановка Вейерштрасса',
        en: 'Trigonometric integrals: parity shortcuts and Weierstrass universal substitution',
      },
      {
        uz: "Irratsional funksiyalar: EKUK usuli, trigonometrik va Eyler almashtirishlari",
        ru: 'Иррациональные функции: НОК, тригонометрические и подстановки Эйлера',
        en: 'Irrational integrals: LCM power substitution, trig triangles, and Euler methods',
      },
    ],
  },
  {
    id: 'slide-3',
    slideNumber: '03',
    kind: 'formulas',
    title: {
      uz: 'Eng sodda kasrlarning 4 ta kanonik turi',
      ru: '4 канонических типа простейших дробей',
      en: 'The 4 Canonical Types of Partial Fractions',
    },
    subtitle: {
      uz: "Har qanday to'g'ri ratsional kasr ushbu 4 turdagi kasrlar yig'indisiga ajraladi",
      ru: 'Любая правильная рациональная дробь раскладывается в сумму этих 4 типов',
      en: 'Every proper rational function decomposes into a linear combination of these 4 types',
    },
    formulas: [
      {
        label: { uz: 'I tur (oddiy haqiqiy ildiz)', ru: 'I тип (простой корень)', en: 'Type I (simple real pole)' },
        latex: '\\int \\frac{A}{x - a}\\,dx = A\\ln|x - a| + C',
      },
      {
        label: { uz: 'II tur (karrali haqiqiy ildiz, k >= 2)', ru: 'II тип (кратный корень, k >= 2)', en: 'Type II (repeated pole, k >= 2)' },
        latex: '\\int \\frac{A}{(x - a)^k}\\,dx = \\frac{A}{(1 - k)(x - a)^{k - 1}} + C',
      },
      {
        label: { uz: 'III tur (keltirilmaydigan kvadrat)', ru: 'III тип (неприводимый квадрат)', en: 'Type III (irreducible quadratic)' },
        latex: '\\int \\frac{Mx + N}{x^2 + px + q}\\,dx = \\frac{M}{2}\\ln(x^2+px+q) + \\frac{2N-Mp}{\\sqrt{4q-p^2}}\\arctan\\frac{2x+p}{\\sqrt{4q-p^2}} + C',
      },
      {
        label: { uz: 'IV tur (karrali kvadrat, k >= 2)', ru: 'IV тип (кратный квадрат, k >= 2)', en: 'Type IV (repeated quadratic, k >= 2)' },
        latex: 'I_k = \\frac{t}{2m^2(k-1)(t^2+m^2)^{k-1}} + \\frac{2k - 3}{2m^2(k - 1)}I_{k - 1}',
      },
    ],
    visualKind: 'partial_types',
  },
  {
    id: 'slide-4',
    slideNumber: '04',
    kind: 'theory',
    title: {
      uz: 'Ratsional kasrlarni ajratish algoritmi',
      ru: 'Алгоритм разложения рациональной дроби',
      en: 'Partial Fraction Decomposition Algorithm',
    },
    bullets: [
      {
        uz: "1-qadam: $\\deg P(x) \\ge \\deg Q(x)$ bo'lsa, ko'phadlarni bo'lib butun qism $W(x)$ ni ajrating.",
        ru: 'Шаг 1: Если $\\deg P(x) \\ge \\deg Q(x)$, выделите целую часть $W(x)$ делением многочленов.',
        en: 'Step 1: If $\\deg P(x) \\ge \\deg Q(x)$, perform long division to isolate polynomial quotient $W(x)$.',
      },
      {
        uz: "2-qadam: Maxraj $Q(x)$ ni $(x - a)^k$ va $(x^2 + px + q)^r$ ko'paytuvchilarga ajrating.",
        ru: 'Шаг 2: Разложите знаменатель $Q(x)$ на линейные и неприводимые квадратные множители.',
        en: 'Step 2: Factor $Q(x)$ over $\\mathbb{R}$ into linear and irreducible quadratic factors.',
      },
      {
        uz: "3-qadam: Noma'lum koeffitsiyentlar $A, B, M, N$ ni ildizlar va koeffitsiyentlarni tenglashtirish bilan toping.",
        ru: 'Шаг 3: Найдите неизвестные коэффициенты $A, B, M, N$ подстановкой корней и приравниванием степеней.',
        en: 'Step 3: Solve for constants $A, B, M, N$ via root substitution and matching coefficients.',
      },
    ],
    callout: {
      uz: "Namuna: $\\int \\frac{2x+3}{x^2+2x+5}\\,dx = \\ln(x^2+2x+5) + \\frac{1}{2}\\arctan\\left(\\frac{x+1}{2}\\right) + C$",
      ru: 'Пример: $\\int \\frac{2x+3}{x^2+2x+5}\\,dx = \\ln(x^2+2x+5) + \\frac{1}{2}\\operatorname{arctg}\\left(\\frac{x+1}{2}\\right) + C$',
      en: 'Example: $\\int \\frac{2x+3}{x^2+2x+5}\\,dx = \\ln(x^2+2x+5) + \\frac{1}{2}\\arctan\\left(\\frac{x+1}{2}\\right) + C$',
    },
  },
  {
    id: 'slide-5',
    slideNumber: '05',
    kind: 'formulas',
    title: {
      uz: 'Trigonometrik funksiyalarni integrallash',
      ru: 'Интегрирование тригонометрических функций',
      en: 'Integration of Trigonometric Functions',
    },
    subtitle: {
      uz: 'Universal $t = \\tan(x/2)$ va simmetrik almashtirishlar tizimi',
      ru: 'Универсальная подстановка $t = \\operatorname{tg}(x/2)$ и частные случаи',
      en: 'Universal $t = \\tan(x/2)$ and specialized parity substitutions',
    },
    formulas: [
      {
        label: { uz: 'Universal almashtirish', ru: 'Универсальная подстановка', en: 'Universal Weierstrass' },
        latex: 't = \\tan\\frac{x}{2} \\implies \\sin x = \\frac{2t}{1+t^2},\\ \\cos x = \\frac{1-t^2}{1+t^2},\\ dx = \\frac{2\\,dt}{1+t^2}',
      },
      {
        label: { uz: 'Sinusga nisbatan toq', ru: 'Нечётность по синусу', en: 'Odd in sine' },
        latex: 'R(-\\sin x, \\cos x) = -R(\\sin x, \\cos x) \\implies t = \\cos x',
      },
      {
        label: { uz: 'Kosinusga nisbatan toq', ru: 'Нечётность по косинусу', en: 'Odd in cosine' },
        latex: 'R(\\sin x, -\\cos x) = -R(\\sin x, \\cos x) \\implies t = \\sin x',
      },
      {
        label: { uz: 'Bir xil ishorali simmetriya', ru: 'Чётность относительно смены знака', en: 'Combined sign invariance' },
        latex: 'R(-\\sin x, -\\cos x) = R(\\sin x, \\cos x) \\implies t = \\tan x',
      },
    ],
    visualKind: 'trig_circle',
  },
  {
    id: 'slide-6',
    slideNumber: '06',
    kind: 'formulas',
    title: {
      uz: 'Irratsional funksiyalarni integrallash usullari',
      ru: 'Методы интегрирования иррациональных функций',
      en: 'Methods for Irrational Functions',
    },
    subtitle: {
      uz: "Ildizlardan xalos bo'lish: EKUK, trigonometrik va Eyler almashtirishlari",
      ru: 'Рационализация радикалов: НОК, тригонометрия и подстановки Эйлера',
      en: 'Eliminating radicals via LCM, trigonometric triangles, and Euler substitutions',
    },
    formulas: [
      {
        label: { uz: 'Chiziqli-kasr ildizlar', ru: 'Дробно-линейные радикалы', en: 'Fractional-linear radicals' },
        latex: '\\frac{ax+b}{cx+d} = t^k,\\quad k = \\text{EKUK}(n_1, n_2, \\dots)',
      },
      {
        label: { uz: 'Kvadrat ildiz (Trigonometrik)', ru: 'Тригонометрические замены', en: 'Trigonometric substitutions' },
        latex: '\\sqrt{a^2-x^2}: x=a\\sin t;\\quad \\sqrt{a^2+x^2}: x=a\\tan t;\\quad \\sqrt{x^2-a^2}: x=\\frac{a}{\\cos t}',
      },
      {
        label: { uz: 'I Eyler almashtirishi (a > 0)', ru: 'I подстановка Эйлера (a > 0)', en: 'Euler 1st substitution (a > 0)' },
        latex: '\\sqrt{ax^2 + bx + c} = t \\pm \\sqrt{a}\\,x',
      },
      {
        label: { uz: 'II va III Eyler almashtirishi', ru: 'II и III подстановки Эйлера', en: 'Euler 2nd & 3rd substitutions' },
        latex: 'c > 0:\\ xt \\pm \\sqrt{c}; \\qquad D > 0:\\ t(x - x_1)',
      },
    ],
    visualKind: 'euler_triangle',
  },
  {
    id: 'slide-7',
    slideNumber: '07',
    kind: 'example',
    title: {
      uz: 'Amaliy misollar yechimi namunalari',
      ru: 'Разбор ключевых практических примеров',
      en: 'Worked Practical Solutions Showcase',
    },
    bullets: [
      {
        uz: "1. Ratsional kasr: $\\int \\frac{dx}{x^2 - 9} = \\frac{1}{6}\\ln\\left|\\frac{x-3}{x+3}\\right| + C$",
        ru: '1. Рациональная дробь: $\\int \\frac{dx}{x^2 - 9} = \\frac{1}{6}\\ln\\left|\\frac{x-3}{x+3}\\right| + C$',
        en: '1. Rational fraction: $\\int \\frac{dx}{x^2 - 9} = \\frac{1}{6}\\ln\\left|\\frac{x-3}{x+3}\\right| + C$',
      },
      {
        uz: "2. Universal almashtirish: $\\int \\frac{dx}{5+3\\cos x} = \\frac{1}{2}\\arctan\\left(\\frac{1}{2}\\tan\\frac{x}{2}\\right) + C$",
        ru: '2. Универсальная замена: $\\int \\frac{dx}{5+3\\cos x} = \\frac{1}{2}\\operatorname{arctg}\\left(\\frac{1}{2}\\operatorname{tg}\\frac{x}{2}\\right) + C$',
        en: '2. Universal substitution: $\\int \\frac{dx}{5+3\\cos x} = \\frac{1}{2}\\arctan\\left(\\frac{1}{2}\\tan\\frac{x}{2}\\right) + C$',
      },
      {
        uz: "3. Irratsional uchburchak: $\\int \\frac{dx}{x^2\\sqrt{9-x^2}} = -\\frac{\\sqrt{9-x^2}}{9x} + C$",
        ru: '3. Иррациональный корень: $\\int \\frac{dx}{x^2\\sqrt{9-x^2}} = -\\frac{\\sqrt{9-x^2}}{9x} + C$',
        en: '3. Radical triangle: $\\int \\frac{dx}{x^2\\sqrt{9-x^2}} = -\\frac{\\sqrt{9-x^2}}{9x} + C$',
      },
    ],
    callout: {
      uz: "Eslatma: Har bir natijani differensiallash orqali tekshirish mumkin!",
      ru: 'Примечание: Правильность каждого ответа легко проверяется дифференцированием.',
      en: 'Tip: Every antiderivative can be verified directly by differentiating back to the integrand.',
    },
  },
  {
    id: 'slide-8',
    slideNumber: '08',
    kind: 'application',
    title: {
      uz: 'Gidroenergetika va elektroenergetikada qo‘llanilishi',
      ru: 'Применение в гидроэнергетике и электроэнергетике',
      en: 'Applications in Hydropower & Power Engineering',
    },
    subtitle: {
      uz: "38-26-guruh · Gidroenergetika yo'nalishi muhandislik masalalari",
      ru: 'Инженерные расчёты по направлению «Гидроэнергетика» (группа 38-26)',
      en: 'Engineering Calculations for Hydropower Systems (Group 38-26)',
    },
    bullets: [
      {
        uz: "Doiraviy quvur va suv o'tkazgich ko'ndalang kesimi yuzasi hamda gidravlik bosimini hisoblashda $\\int \\sqrt{R^2 - x^2}\\,dx$ irratsional integrali ishlatiladi.",
        ru: 'Интеграл $\\int \\sqrt{R^2 - x^2}\\,dx$ определяет площадь живого сечения и гидростатическое давление в круглых водоводах ГЭС.',
        en: 'The irrational integral $\\int \\sqrt{R^2 - x^2}\\,dx$ computes wetted cross-sectional area and hydrostatic force on circular penstocks.',
      },
      {
        uz: "Gidrogeneratorning o'zgaruvchan tok quvvatini va energiya balansini topishda $\\int \\sin^2(\\omega t)\\,dt$ trigonometrik integrali qo'llanadi.",
        ru: 'Тригонометрические интегралы $\\int \\sin^2(\\omega t)\\,dt$ применяются для расчёта активной мощности синхронных гидрогенераторов.',
        en: 'Trigonometric integrals $\\int \\sin^2(\\omega t)\\,dt$ determine active power and energy yield in synchronous hydro-generators.',
      },
      {
        uz: "Turbina regulyatorining o'tish jarayonlari va Laplas almashtirishlarida ratsional kasrlarni eng sodda kasrlarga yoyish asosiy bosqichdir.",
        ru: 'Разложение на простейшие дроби необходимо при обращении преобразования Лапласа в системах автоматического регулирования турбин.',
        en: 'Partial fraction decomposition is essential for inverse Laplace transforms in hydraulic turbine governor dynamics.',
      },
    ],
    visualKind: 'hydro_turbine',
  },
  {
    id: 'slide-9',
    slideNumber: '09',
    kind: 'summary',
    title: {
      uz: "Xulosa va e'tiboringiz uchun rahmat!",
      ru: 'Заключение и спасибо за внимание!',
      en: 'Conclusion & Thank You!',
    },
    subtitle: {
      uz: "Andijon davlat texnika instituti · Elektroenergetika muhandisligi fakulteti · Gidroenergetika yo'nalishi · 38-26-guruh",
      ru: 'Андижанский государственный технический институт · Факультет электроэнергетики · Группа 38-26',
      en: 'Andijan State Technical Institute · Faculty of Electrical Power Engineering · Group 38-26',
    },
    bullets: [
      {
        uz: "Tayyorladi: 38-26-guruh talabasi Ne'matov Islomjon",
        ru: 'Подготовил: студент группы 38-26 Неъматов Исломжон',
        en: "Prepared by: Group 38-26 student Ne'matov Islomjon",
      },
      {
        uz: 'Fan o‘qituvchisi: Usmonova Nodiraxon',
        ru: 'Преподаватель дисциплины: Усмонова Нодирахон',
        en: 'Course Instructor: Usmonova Nodiraxon',
      },
      {
        uz: "O'z bilimingizni mustahkamlash uchun saytdagi Misollar, Video darslar va Testlar bo'limlaridan foydalaning.",
        ru: 'Для закрепления материала перейдите в разделы «Примеры», «Видеоуроки» и «Тесты» на сайте.',
        en: 'Continue to the Worked Examples, Video Lectures, and Knowledge Quiz sections on the website.',
      },
    ],
  },
];
