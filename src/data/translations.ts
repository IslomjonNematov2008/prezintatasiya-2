import { Lang } from '../types/math';

export interface UIStrings {
  brandName: string;
  nav: {
    theory: string;
    examples: string;
    videos: string;
    quiz: string;
    presentBtn: string;
  };
  workspace: {
    websiteMode: string;
    presentationMode: string;
    lightMode: string;
    darkMode: string;
    languageLabel: string;
  };
  hero: {
    topicKicker: string;
    headline: string;
    subheadline: string;
    attributionIntroPrefix: string;
    institution: string;
    faculty: string;
    specialtyAndGroup: string;
    studentName: string;
    subjectAndWork: string;
    teacherPrefix: string;
    teacherName: string;
    hoverHint: string;
    hoverCards: {
      institutionTitle: string;
      institutionDesc: string;
      facultyTitle: string;
      facultyDesc: string;
      studentTitle: string;
      studentDesc: string;
      teacherTitle: string;
      teacherDesc: string;
    };
    ctaPresentation: string;
    ctaStartLearning: string;
    blueprintLabel: string;
    curriculumRefTitle: string;
    curriculumRefDesc: string;
    stats: {
      topicsValue: string;
      topicsLabel: string;
      examplesValue: string;
      examplesLabel: string;
      videosValue: string;
      videosLabel: string;
      testsValue: string;
      testsLabel: string;
    };
  };
  visualizer: {
    sectionTitle: string;
    sectionSubtitle: string;
    modePartial: string;
    modeTrig: string;
    modeIrrational: string;
    paramA: string;
    paramUpper: string;
    areaLabel: string;
    antiderivativeLabel: string;
    substitutionLabel: string;
    play: string;
    pause: string;
    reset: string;
    legendCurve: string;
    legendArea: string;
    legendAuxiliary: string;
  };
  theory: {
    sectionTitle: string;
    sectionSubtitle: string;
    algorithmTitle: string;
    keyRuleLabel: string;
    openInPresentation: string;
  };
  examples: {
    sectionTitle: string;
    sectionSubtitle: string;
    filterAll: string;
    filterPartial: string;
    filterTrig: string;
    filterIrrational: string;
    difficultyBasic: string;
    difficultyIntermediate: string;
    difficultyAdvanced: string;
    hintLabel: string;
    showHint: string;
    hideHint: string;
    nextStep: string;
    showAllSteps: string;
    collapseSteps: string;
    finalAnswer: string;
    stepWord: string;
  };
  videos: {
    sectionTitle: string;
    sectionSubtitle: string;
    playlistTitle: string;
    chaptersTitle: string;
    subtitlesOn: string;
    subtitlesOff: string;
    speedLabel: string;
    lessonCountLabel: string;
    instructorLabel: string;
    playingLabel: string;
    pausedLabel: string;
  };
  quiz: {
    sectionTitle: string;
    sectionSubtitle: string;
    filterAll: string;
    filterPartial: string;
    filterTrig: string;
    filterIrrational: string;
    questionOf: string;
    scoreLabel: string;
    bestScoreLabel: string;
    checkAnswer: string;
    nextQuestion: string;
    finishQuiz: string;
    restartQuiz: string;
    correctBadge: string;
    incorrectBadge: string;
    explanationTitle: string;
    resultTitle: string;
    resultExcellent: string;
    resultGood: string;
    resultPractice: string;
    reviewMistakes: string;
  };
  presentation: {
    exitToSite: string;
    slideLabel: string;
    prevSlide: string;
    nextSlide: string;
    overview: string;
    fullscreen: string;
    exitFullscreen: string;
    shortcutsHint: string;
    coverBadge: string;
  };
  footer: {
    copyright: string;
    academicLine: string;
    backToTop: string;
  };
}

export const translations: Record<Lang, UIStrings> = {
  uz: {
    brandName: 'Oliy Matematika',
    nav: {
      theory: 'Nazariya',
      examples: 'Misollar',
      videos: 'Videolar',
      quiz: 'Testlar',
      presentBtn: 'Prezentatsiya',
    },
    workspace: {
      websiteMode: 'Sayt rejimi',
      presentationMode: 'Prezentatsiya',
      lightMode: 'Kun',
      darkMode: 'Tun',
      languageLabel: 'Til',
    },
    hero: {
      topicKicker: "15-mavzu · Oliy matematika o'quv moduli",
      headline: 'Eng sodda kasrlarni, trigonometrik va irratsional funksiyalarni integrallash',
      subheadline:
        "Ratsional kasrlarni elementar bo'laklarga ajratish, Veyershtrass universal almashtirishi hamda trigonometrik va Eyler almashtirishlarini interaktiv grafiklar, video darslar va testlar orqali o'zlashtiring.",
      attributionIntroPrefix: '',
      institution: 'Andijon davlat texnika instituti',
      faculty: 'Elektroenergetika muhandisligi fakulteti',
      specialtyAndGroup: "Gidroenergetika yo'nalishi 38-26-guruh talabasi",
      studentName: "Ne'matov Islomjonning",
      subjectAndWork: '"Oliy matematika" fanidan yaratgan prezentatsiyasi',
      teacherPrefix: 'Fan o‘qituvchisi:',
      teacherName: '"Usmonova Nodiraxon"',
      hoverHint: "Batafsil ma'lumotni ko'rish uchun ajratilgan matnlar ustiga kursorni olib boring",
      hoverCards: {
        institutionTitle: 'Andijon davlat texnika instituti',
        institutionDesc:
          "Muhandislik va texnika yo'nalishlari bo'yicha yuqori malakali kadrlar tayyorlovchi yetakchi oliy ta'lim muassasasi.",
        facultyTitle: 'Elektroenergetika muhandisligi · Gidroenergetika',
        facultyDesc:
          "Suv oqimi dinamikasi, turbina gidravlikasi va energetik tizimlarni hisoblashda aniq integrallar asosiy matematik apparat hisoblanadi.",
        studentTitle: "Ne'matov Islomjon · 38-26-guruh",
        studentDesc:
          "Gidroenergetika yo'nalishi talabasi. Oliy matematika fanining 15-mavzusi bo'yicha interaktiv veb-portal va prezentatsiya muallifi.",
        teacherTitle: 'Usmonova Nodiraxon',
        teacherDesc:
          "Oliy matematika fani o'qituvchisi va ilmiy-uslubiy rahbar. Mavzu nazariyasi hamda amaliy misollar tizimiga rahbarlik qilgan.",
      },
      ctaPresentation: 'Prezentatsiyani ochish',
      ctaStartLearning: "Mavzuni o'rganish",
      blueprintLabel: 'O‘quv dasturi asosida',
      curriculumRefTitle: '15-mavzu rasmiy nomi',
      curriculumRefDesc: 'Eng sodda kasrlarni integrallash. Trigonometrik va irratsional funksiyalarni integrallash.',
      stats: {
        topicsValue: '3',
        topicsLabel: "Nazariy bo'lim va laboratoriya",
        examplesValue: '9',
        examplesLabel: 'Qadamma-qadam yechilgan misol',
        videosValue: '4',
        videosLabel: 'Interaktiv animatsion video dars',
        testsValue: '12',
        testsLabel: 'Bilimni tekshirish test savoli',
      },
    },
    visualizer: {
      sectionTitle: 'Interaktiv integral laboratoriyasi',
      sectionSubtitle:
        'Parametrlarni o‘zgartirib, funksiya grafigi, egri chiziq ostidagi yuzani va almashtirish geometrik ma’nosini jonli kuzating.',
      modePartial: 'Eng sodda kasrlar',
      modeTrig: 'Trigonometrik',
      modeIrrational: 'Irratsional',
      paramA: 'Parametr a',
      paramUpper: 'Yuqori chegara b',
      areaLabel: 'Aniq integral qiymati',
      antiderivativeLabel: "Boshlang'ich funksiya",
      substitutionLabel: 'Qo‘llaniladigan almashtirish',
      play: 'Animatsiya',
      pause: 'To‘xtatish',
      reset: 'Tiklash',
      legendCurve: 'Funksiya f(x)',
      legendArea: 'Integral yuzasi',
      legendAuxiliary: 'Yordamchi geometriya',
    },
    theory: {
      sectionTitle: 'Nazariy asoslar va usullar',
      sectionSubtitle:
        "Integrallashning uchta asosiy sinfi: ratsional kasrlar, trigonometrik ifodalar hamda irratsional funksiyalarni yechish algoritmlari.",
      algorithmTitle: 'Amaliy yechish algoritmi',
      keyRuleLabel: 'Asosiy qoida',
      openInPresentation: 'Slaydda ko‘rish',
    },
    examples: {
      sectionTitle: 'Misollar va qadamma-qadam yechimlar',
      sectionSubtitle:
        "Har bir bo'lim bo'yicha eng muhim namunaviy misollar. Yechimni bosqichma-bosqich ochib o'zingizni tekshiring.",
      filterAll: 'Barchasi',
      filterPartial: 'Sodda kasrlar',
      filterTrig: 'Trigonometrik',
      filterIrrational: 'Irratsional',
      difficultyBasic: 'Boshlang‘ich',
      difficultyIntermediate: 'O‘rta',
      difficultyAdvanced: 'Murakkab',
      hintLabel: 'Ko‘rsatma',
      showHint: 'Ko‘rsatmani ko‘rish',
      hideHint: 'Ko‘rsatmani yashirish',
      nextStep: 'Keyingi qadam',
      showAllSteps: 'Barcha qadamlarni ochish',
      collapseSteps: 'Yopish',
      finalAnswer: 'Yakuniy javob',
      stepWord: 'qadam',
    },
    videos: {
      sectionTitle: 'Video darslar studiyasi',
      sectionSubtitle:
        "Mavzuga mos animatsion video roliklar bo'limi. Formulalar va grafiklarning shakllanishini real vaqtda tomosha qiling.",
      playlistTitle: 'Video roliklar ro‘yxati',
      chaptersTitle: 'Video qismlari',
      subtitlesOn: 'Subtitr: Yoqilgan',
      subtitlesOff: 'Subtitr: O‘chirilgan',
      speedLabel: 'Tezlik',
      lessonCountLabel: 'ta video dars',
      instructorLabel: 'Mavzu muallifi',
      playingLabel: 'Ijro etilmoqda',
      pausedLabel: 'Pauza',
    },
    quiz: {
      sectionTitle: 'Bilimni sinash testlari',
      sectionSubtitle:
        "Mavzu bo'yicha o'z bilimingizni baholang. Har bir javobdan so'ng batafsil matematik izoh beriladi.",
      filterAll: 'Umumiy test (12)',
      filterPartial: 'Sodda kasrlar (4)',
      filterTrig: 'Trigonometrik (4)',
      filterIrrational: 'Irratsional (4)',
      questionOf: 'Savol',
      scoreLabel: 'Natija',
      bestScoreLabel: 'Eng yaxshi natija',
      checkAnswer: 'Javobni tekshirish',
      nextQuestion: 'Keyingi savol',
      finishQuiz: 'Natijani ko‘rish',
      restartQuiz: 'Testni qayta boshlash',
      correctBadge: 'To‘g‘ri javob',
      incorrectBadge: 'Noto‘g‘ri javob',
      explanationTitle: 'Matematik izoh',
      resultTitle: 'Test yakunlandi',
      resultExcellent: 'A’lo daraja! Mavzuni to‘liq va chuqur o‘zlashtirgansiz.',
      resultGood: 'Yaxshi natija! Qiyinroq misollarni yana bir bor ko‘rib chiqing.',
      resultPractice: 'Nazariya va misollar bo‘limini qayta takrorlash tavsiya etiladi.',
      reviewMistakes: 'Savollarni tahlil qilish',
    },
    presentation: {
      exitToSite: 'Saytga qaytish',
      slideLabel: 'Slayd',
      prevSlide: 'Oldingi',
      nextSlide: 'Keyingi',
      overview: 'Slaydlar ro‘yxati',
      fullscreen: 'To‘liq ekran',
      exitFullscreen: 'Chiqish',
      shortcutsHint: 'Klaviatura: ← / → slayd almashtirish · Esc saytga qaytish',
      coverBadge: '15-mavzu · Akademik prezentatsiya',
    },
    footer: {
      copyright: "© 2026 Oliy Matematika — Integrallash Studiyasi. Barcha huquqlar himoyalangan.",
      academicLine:
        "Andijon davlat texnika instituti · Elektroenergetika muhandisligi fakulteti · 38-26-guruh · Ne'matov Islomjon",
      backToTop: 'Yuqoriga qaytish',
    },
  },

  ru: {
    brandName: 'Высшая Математика',
    nav: {
      theory: 'Теория',
      examples: 'Примеры',
      videos: 'Видеоуроки',
      quiz: 'Тесты',
      presentBtn: 'Презентация',
    },
    workspace: {
      websiteMode: 'Режим сайта',
      presentationMode: 'Презентация',
      lightMode: 'День',
      darkMode: 'Ночь',
      languageLabel: 'Язык',
    },
    hero: {
      topicKicker: 'Тема 15 · Учебный модуль по высшей математике',
      headline: 'Интегрирование простейших дробей, тригонометрических и иррациональных функций',
      subheadline:
        'Освойте разложение рациональных дробей, универсальную подстановку Вейерштрасса, а также тригонометрические и подстановки Эйлера с помощью интерактивных графиков, видеоуроков и тестов.',
      attributionIntroPrefix: '',
      institution: 'Андижанский государственный технический институт',
      faculty: 'Факультет электроэнергетической инженерии',
      specialtyAndGroup: 'Направление «Гидроэнергетика», студент группы 38-26',
      studentName: 'Неъматова Исломжона',
      subjectAndWork: 'презентация по предмету «Высшая математика»',
      teacherPrefix: 'Преподаватель дисциплины:',
      teacherName: '«Усмонова Нодирахон»',
      hoverHint: 'Наведите курсор на выделенные фрагменты текста, чтобы увидеть подробную информацию',
      hoverCards: {
        institutionTitle: 'Андижанский государственный технический институт',
        institutionDesc:
          'Ведущий технический вуз, готовящий квалифицированных инженеров в области энергетики и машиностроения.',
        facultyTitle: 'Электроэнергетика · Направление «Гидроэнергетика»',
        facultyDesc:
          'Интегральное исчисление является ключевым инструментом для расчёта гидротурбин, профилей потока и энергетических систем.',
        studentTitle: 'Неъматов Исломжон · Группа 38-26',
        studentDesc:
          'Студент направления «Гидроэнергетика», автор интерактивного веб-портала и презентации по теме №15.',
        teacherTitle: 'Усмонова Нодирахон',
        teacherDesc:
          'Преподаватель высшей математики и научный руководитель учебного проекта по методам интегрирования.',
      },
      ctaPresentation: 'Открыть презентацию',
      ctaStartLearning: 'Изучить тему',
      blueprintLabel: 'По учебной программе',
      curriculumRefTitle: 'Официальное название темы 15',
      curriculumRefDesc: 'Интегрирование простейших дробей. Интегрирование тригонометрических и иррациональных функций.',
      stats: {
        topicsValue: '3',
        topicsLabel: 'Теоретических раздела и лаборатория',
        examplesValue: '9',
        examplesLabel: 'Подробно решённых примеров',
        videosValue: '4',
        videosLabel: 'Анимированных видеоурока',
        testsValue: '12',
        testsLabel: 'Тестовых заданий для проверки',
      },
    },
    visualizer: {
      sectionTitle: 'Интерактивная лаборатория интегралов',
      sectionSubtitle:
        'Изменяйте параметры и наблюдайте в реальном времени график функции, площадь под кривой и геометрический смысл подстановки.',
      modePartial: 'Простейшие дроби',
      modeTrig: 'Тригонометрические',
      modeIrrational: 'Иррациональные',
      paramA: 'Параметр a',
      paramUpper: 'Верхний предел b',
      areaLabel: 'Значение определённого интеграла',
      antiderivativeLabel: 'Первообразная функция',
      substitutionLabel: 'Применяемая подстановка',
      play: 'Анимация',
      pause: 'Пауза',
      reset: 'Сброс',
      legendCurve: 'Функция f(x)',
      legendArea: 'Площадь интеграла',
      legendAuxiliary: 'Вспомогательная геометрия',
    },
    theory: {
      sectionTitle: 'Теоретические основы и методы',
      sectionSubtitle:
        'Три фундаментальных класса интегралов: простейшие рациональные дроби, тригонометрия и иррациональные выражения.',
      algorithmTitle: 'Алгоритм решения',
      keyRuleLabel: 'Ключевое правило',
      openInPresentation: 'Открыть в слайдах',
    },
    examples: {
      sectionTitle: 'Примеры и пошаговые решения',
      sectionSubtitle:
        'Типовые университетские задачи по каждому разделу. Открывайте решение шаг за шагом для самопроверки.',
      filterAll: 'Все',
      filterPartial: 'Простейшие дроби',
      filterTrig: 'Тригонометрия',
      filterIrrational: 'Иррациональные',
      difficultyBasic: 'Базовый',
      difficultyIntermediate: 'Средний',
      difficultyAdvanced: 'Повышенный',
      hintLabel: 'Подсказка',
      showHint: 'Показать подсказку',
      hideHint: 'Скрыть подсказку',
      nextStep: 'Следующий шаг',
      showAllSteps: 'Показать все шаги',
      collapseSteps: 'Свернуть',
      finalAnswer: 'Итоговый ответ',
      stepWord: 'шаг',
    },
    videos: {
      sectionTitle: 'Студия видеоуроков',
      sectionSubtitle:
        'Отдельный раздел обучающих анимированных видеороликов с пошаговым выводом формул и визуализацией графиков.',
      playlistTitle: 'Список видеоуроков',
      chaptersTitle: 'Эпизоды урока',
      subtitlesOn: 'Субтитры: Вкл',
      subtitlesOff: 'Субтитры: Выкл',
      speedLabel: 'Скорость',
      lessonCountLabel: 'видеоурока',
      instructorLabel: 'Автор курса',
      playingLabel: 'Воспроизведение',
      pausedLabel: 'Пауза',
    },
    quiz: {
      sectionTitle: 'Тестирование знаний',
      sectionSubtitle:
        'Проверьте уровень усвоения материала. После каждого ответа отображается подробное математическое объяснение.',
      filterAll: 'Общий тест (12)',
      filterPartial: 'Простейшие дроби (4)',
      filterTrig: 'Тригонометрия (4)',
      filterIrrational: 'Иррациональные (4)',
      questionOf: 'Вопрос',
      scoreLabel: 'Результат',
      bestScoreLabel: 'Лучший результат',
      checkAnswer: 'Проверить ответ',
      nextQuestion: 'Следующий вопрос',
      finishQuiz: 'Показать итоги',
      restartQuiz: 'Пройти заново',
      correctBadge: 'Верный ответ',
      incorrectBadge: 'Неверный ответ',
      explanationTitle: 'Математическое пояснение',
      resultTitle: 'Тест завершён',
      resultExcellent: 'Отличный результат! Вы уверенно владеете всеми методами интегрирования.',
      resultGood: 'Хороший результат! Повторите сложные случаи подстановок.',
      resultPractice: 'Рекомендуем ещё раз изучить разделы теории и разобрать примеры.',
      reviewMistakes: 'Разобрать вопросы',
    },
    presentation: {
      exitToSite: 'Вернуться на сайт',
      slideLabel: 'Слайд',
      prevSlide: 'Назад',
      nextSlide: 'Далее',
      overview: 'Все слайды',
      fullscreen: 'Полный экран',
      exitFullscreen: 'Обычный вид',
      shortcutsHint: 'Клавиши: ← / → переключение слайдов · Esc выход на сайт',
      coverBadge: 'Тема 15 · Академическая презентация',
    },
    footer: {
      copyright: '© 2026 Высшая Математика — Студия Интегрирования. Все права защищены.',
      academicLine:
        'Андижанский государственный технический институт · Факультет электроэнергетики · Группа 38-26 · Неъматов Исломжон',
      backToTop: 'Наверх',
    },
  },

  en: {
    brandName: 'Higher Mathematics',
    nav: {
      theory: 'Theory',
      examples: 'Examples',
      videos: 'Videos',
      quiz: 'Quiz',
      presentBtn: 'Presentation',
    },
    workspace: {
      websiteMode: 'Website Mode',
      presentationMode: 'Presentation',
      lightMode: 'Day',
      darkMode: 'Night',
      languageLabel: 'Language',
    },
    hero: {
      topicKicker: 'Topic 15 · Higher Mathematics Learning Module',
      headline: 'Integration of Partial Fractions, Trigonometric and Irrational Functions',
      subheadline:
        'Master partial fraction decomposition, the universal Weierstrass substitution, and trigonometric & Euler substitutions through live curve visualizers, animated video lessons, and interactive quizzes.',
      attributionIntroPrefix: '',
      institution: 'Andijan State Technical Institute',
      faculty: 'Faculty of Electrical Power Engineering',
      specialtyAndGroup: 'Hydropower Engineering, Group 38-26 student',
      studentName: "Ne'matov Islomjon's",
      subjectAndWork: 'presentation created for the "Higher Mathematics" course',
      teacherPrefix: 'Course Instructor:',
      teacherName: '"Usmonova Nodiraxon"',
      hoverHint: 'Hover over the highlighted academic credits to inspect institutional and course details',
      hoverCards: {
        institutionTitle: 'Andijan State Technical Institute',
        institutionDesc:
          'Leading technical university training engineering specialists across power, energy, and applied mathematics.',
        facultyTitle: 'Electrical Power Engineering · Hydropower',
        facultyDesc:
          'Definite and indefinite integrals form the mathematical foundation for turbine hydraulics, flow profiles, and energy systems.',
        studentTitle: "Ne'matov Islomjon · Group 38-26",
        studentDesc:
          'Hydropower Engineering student and author of this interactive web platform and presentation on Topic 15.',
        teacherTitle: 'Usmonova Nodiraxon',
        teacherDesc:
          'Higher Mathematics lecturer and academic advisor overseeing the theoretical structure and problem set.',
      },
      ctaPresentation: 'Launch Presentation',
      ctaStartLearning: 'Start Learning',
      blueprintLabel: 'Syllabus Alignment',
      curriculumRefTitle: 'Official Topic 15 Title',
      curriculumRefDesc: 'Integration of simplest fractions. Integration of trigonometric and irrational functions.',
      stats: {
        topicsValue: '3',
        topicsLabel: 'Core theory modules & live lab',
        examplesValue: '9',
        examplesLabel: 'Step-by-step worked problems',
        videosValue: '4',
        videosLabel: 'Animated blackboard video lessons',
        testsValue: '12',
        testsLabel: 'Interactive assessment questions',
      },
    },
    visualizer: {
      sectionTitle: 'Interactive Integral Laboratory',
      sectionSubtitle:
        'Adjust parameters in real time to observe function curves, shaded definite integral areas, and geometric substitutions.',
      modePartial: 'Partial Fractions',
      modeTrig: 'Trigonometric',
      modeIrrational: 'Irrational',
      paramA: 'Parameter a',
      paramUpper: 'Upper limit b',
      areaLabel: 'Definite Integral Value',
      antiderivativeLabel: 'Antiderivative',
      substitutionLabel: 'Active Substitution',
      play: 'Animate',
      pause: 'Pause',
      reset: 'Reset',
      legendCurve: 'Function f(x)',
      legendArea: 'Integral Area',
      legendAuxiliary: 'Geometric Reference',
    },
    theory: {
      sectionTitle: 'Theoretical Foundations & Methods',
      sectionSubtitle:
        'Three foundational integral classes: elementary rational fractions, trigonometric expressions, and irrational radicals.',
      algorithmTitle: 'Step-by-Step Algorithm',
      keyRuleLabel: 'Core Principle',
      openInPresentation: 'View in Slides',
    },
    examples: {
      sectionTitle: 'Worked Examples & Solutions',
      sectionSubtitle:
        'Curated calculus problems across every subtopic. Reveal derivations step by step to verify your own work.',
      filterAll: 'All',
      filterPartial: 'Partial Fractions',
      filterTrig: 'Trigonometric',
      filterIrrational: 'Irrational',
      difficultyBasic: 'Basic',
      difficultyIntermediate: 'Intermediate',
      difficultyAdvanced: 'Advanced',
      hintLabel: 'Hint',
      showHint: 'Show Hint',
      hideHint: 'Hide Hint',
      nextStep: 'Next Step',
      showAllSteps: 'Reveal All Steps',
      collapseSteps: 'Collapse',
      finalAnswer: 'Final Answer',
      stepWord: 'step',
    },
    videos: {
      sectionTitle: 'Video Lectures Studio',
      sectionSubtitle:
        'Dedicated animated math lessons demonstrating partial fraction splitting, trigonometric triangles, and radical curves.',
      playlistTitle: 'Lecture Playlist',
      chaptersTitle: 'Lesson Chapters',
      subtitlesOn: 'Captions: On',
      subtitlesOff: 'Captions: Off',
      speedLabel: 'Speed',
      lessonCountLabel: 'video lessons',
      instructorLabel: 'Prepared by',
      playingLabel: 'Playing',
      pausedLabel: 'Paused',
    },
    quiz: {
      sectionTitle: 'Knowledge Assessment Quiz',
      sectionSubtitle:
        'Test your mastery of Topic 15. Every question includes a complete mathematical explanation after submission.',
      filterAll: 'Full Exam (12)',
      filterPartial: 'Partial Fractions (4)',
      filterTrig: 'Trigonometric (4)',
      filterIrrational: 'Irrational (4)',
      questionOf: 'Question',
      scoreLabel: 'Score',
      bestScoreLabel: 'Best Score',
      checkAnswer: 'Check Answer',
      nextQuestion: 'Next Question',
      finishQuiz: 'View Results',
      restartQuiz: 'Retake Quiz',
      correctBadge: 'Correct',
      incorrectBadge: 'Incorrect',
      explanationTitle: 'Mathematical Explanation',
      resultTitle: 'Assessment Complete',
      resultExcellent: 'Outstanding mastery! You have a complete command of all three integration methods.',
      resultGood: 'Solid performance! Review the advanced substitutions to reach 100%.',
      resultPractice: 'Review the theory algorithms and worked examples before retaking.',
      reviewMistakes: 'Review Questions',
    },
    presentation: {
      exitToSite: 'Back to Website',
      slideLabel: 'Slide',
      prevSlide: 'Previous',
      nextSlide: 'Next',
      overview: 'Slide Grid',
      fullscreen: 'Fullscreen',
      exitFullscreen: 'Exit Fullscreen',
      shortcutsHint: 'Keys: ← / → navigate slides · Esc return to website',
      coverBadge: 'Topic 15 · Academic Presentation',
    },
    footer: {
      copyright: '© 2026 Higher Mathematics — Integration Studio. All rights reserved.',
      academicLine:
        "Andijan State Technical Institute · Faculty of Electrical Power Engineering · Group 38-26 · Ne'matov Islomjon",
      backToTop: 'Back to Top',
    },
  },
};
