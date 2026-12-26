/**
 * STANFORD Educational Center - Internationalization (i18n)
 * Languages: Russian (ru), English (en), Uzbek (uz)
 */

const translations = {
  ru: {
    // Header & Navigation
    centerSubtitle: "Учебный центр",
    pageTitle: "Учебный центр STANFORD в Бекабаде | Курсы английского языка, IELTS, математики",
    pageDescription: "Учебный центр STANFORD в Бекабаде. Качественные курсы английского языка, подготовка к IELTS, углубленная математика, биология и химия для поступления в вузы. Бесплатный пробный урок!",
    navHome: "Главная",
    navAbout: "О нас",
    navCourses: "Курсы",
    navTeachers: "Преподаватели",
    navAlumni: "Выпускники",
    navContacts: "Контакты",
    btnEnroll: "Записаться",
    themeToggleTitle: "Сменить тему (Светлая / Темная)",
    themeLight: "Светлая тема",
    themeDark: "Темная тема",
    langSelectTitle: "Выбрать язык",

    // Hero
    heroBadge: "Набор на новый академический семестр открыт",
    heroTitlePrefix: "Твой путь в мировые вузы начинается в",
    heroOffer: "Премиальный учебный центр подготовки абитуриентов и школьников. Углубленный <span class=\"text-neutral-900 dark:text-white font-medium\">английский язык (IELTS)</span>, фундаментальная <span class=\"text-neutral-900 dark:text-white font-medium\">биология и химия</span> для медицинских вузов, а также профильная <span class=\"text-neutral-900 dark:text-white font-medium\">математика</span>.",
    heroCtaPrimary: "Записаться на бесплатный пробный урок",
    heroCtaSecondary: "Ознакомиться с курсами",
    heroStat1Label: "Поступление на грант и бюджет",
    heroStat2Label: "Успешных выпускников центра",
    heroStat3Label: "Средний результат IELTS",
    heroStat4Label: "Академического опыта и лидерства",
    heroStat4Val: "8+ лет",

    // About
    aboutBadge: "ОБ УЧЕБНОМ ЦЕНТРЕ",
    aboutTitle: "Учебный центр<br /><span class=\"text-gradient-orange\">в Бекабаде</span>",
    aboutDesc: "В Stanford мы помогаем школьникам разобраться в сложных темах и подготовиться к экзаменам. У нас можно изучать английский язык, математику, биологию и химию.",
    aboutMissionBadge: "На занятиях",
    aboutMissionText: "Объясняем тему на примерах, а затем вместе решаем задания.",
    aboutEnvBadge: "Перед экзаменом",
    aboutEnvText: "Разбираем формат экзамена и даём пробные тесты. После теста обсуждаем ошибки и решаем, что стоит повторить.",
    aboutStatTeachers: "Разбор темы",
    aboutStatSupport: "Практика",
    aboutStatMock: "Работа над ошибками",

    // Courses
    coursesBadge: "ПРОГРАММЫ ОБУЧЕНИЯ",
    coursesTitle: "Курсы для достижения <span class=\"text-gradient-orange\">максимальных баллов</span>",
    coursesDesc: "Интенсивные авторские программы, адаптированные под форматы современных международных и вступительных экзаменов.",
    coursesCardBtn: "Записаться на курс",
    
    // Course 1
    c1Track: "IELTS & General",
    c1Title: "Английский язык",
    c1Desc: "Комплексная подготовка от уровня Beginner до Advanced (C1) и таргетированный интенсив по сдаче IELTS на 7.5+. Разговорные клубы с носителями языка, тренинг Academic Writing и аудирования.",
    c1DurLabel: "Длительность:",
    c1DurVal: "3 – 9 месяцев (3 р/нед по 90 мин)",
    c1ScoreLabel: "Результат:",
    c1ScoreVal: "B2 и выше",

    // Course 2
    c2TopChoice: "Топ выбор абитуриентов",
    c2Track: "Медицинский трек",
    c2Title: "Биология и Химия",
    c2Desc: "Специализированная программа для будущих врачей, биохимиков и фармацевтов. Глубокое понимание анатомии, генетики, органической химии, решение сложных расчетных задач и лабораторные практикумы.",
    c2DurLabel: "Длительность:",
    c2DurVal: "6 – 12 месяцев (4 р/нед)",
    c2ScoreLabel: "Результат:",
    c2ScoreVal: "B и выше",

    // Course 3
    c3Track: "SAT & Вступительные",
    c3Title: "Математика",
    c3Desc: "Профильная математика высшего уровня сложности: параметры, стереометрия, комбинаторика, теория вероятностей, подготовка к SAT Math и внутренним экзаменам технических университетов (NU, МФТИ, ВШЭ).",
    c3DurLabel: "Длительность:",
    c3DurVal: "4 – 8 месяцев (3 р/нед по 90 мин)",
    c3ScoreLabel: "Средний балл:",
    c3ScoreVal: "SAT 1200+",

    // History
    c4Track: "Гуманитарные науки",
    c4Title: "История",
    c4Desc: "Изучаем важные события, разбираем их причины и последствия. Учимся работать с картами и выстраивать события по порядку.",
    c4DurLabel: "Длительность:",
    c4DurVal: "2–4 месяца",
    c4ScoreLabel: "Результат:",
    c4ScoreVal: "Сертификат B и выше",
    coursePrev: "Предыдущий курс",
    courseNext: "Следующий курс",



    // Teachers
    teachersBadge: "ЭКСПЕРТНЫЙ СОСТАВ",
    teachersTitle: "Преподаватели <span class=\"text-gradient-orange\">Stanford</span>",
    teachersCountInfo: "Показано {shown} из {total} преподавателей",
    teachersBtnLoadMore: "Показать еще",
    teachersCertHeader: "Сертификаты и регалии",
    teachersCertHint: "клик для инфо",
    teachersCardBtn: "Записаться на занятие",

    // Alumni
    alumniBadge: "ИСТОРИИ УСПЕХА",
    alumniTitle: "Гордость центра: <span class=\"text-gradient-orange\">наши выпускники</span>",
    alumniDesc: "Реальные студенты, поступившие на гранты в ведущие университеты мира и сдавшие экзамены на высшие баллы.",
    alumniGrantLabel: "Грант",
    
    a1Name: "Алишер Сейткалиев",
    a1Uni: "University of Toronto (Канада)",
    a1Quote: "«Занимался на курсе IELTS у Александра Громова. За 5 месяцев поднял Writing с 6.0 до 7.5 и сдал общий экзамен на 8.0. Поступил на факультет Computer Science с грантом.»",
    a1Major: "Специальность: CS",
    a1Grant: "Грант $42,000",

    a2Name: "Камилла Валиева",
    a2Uni: "Медицинская Академия (Бюджет)",
    a2Quote: "«Благодаря курсу биологии и химии в Stanford я систематизировала знания и отработала лабораторные тесты. 189 баллов позволили выбрать лучший медицинский вуз на полный грант.»",
    a2Major: "Лечебное дело",
    a2Grant: "100% Бюджет",

    a3Name: "Арман Жумабеков",
    a3Uni: "KAIST (Южная Корея)",
    a3Quote: "«Математика в Stanford перевернула мое представление о решении задач. Сдал SAT Math на абсолютный максимум 800 баллов и прошел на полную стипендию в технологический институт KAIST.»",
    a3Major: "Mechanical Eng.",
    a3Grant: "Full Scholarship",

    a4Name: "Диана Ким",
    a4Uni: "Erasmus University Rotterdam",
    a4Quote: "«Невероятная атмосфера и поддержка кураторов. Подготовилась к Academic Speaking и сдала IELTS на феноменальные 8.5! Сейчас учусь в Нидерландах на программе International Business.»",
    a4Major: "Economics",
    a4Grant: "Вступила на бюджет",

    // Work Results / Proofs
    resultsBadge: "Выпускники",
    resultsTitle: "Результаты экзаменов",
    resultsDesc: "Нажмите на карточку, чтобы посмотреть результат",
    res1Title: "Математика",
    res1Sub: "Abdumalikov Sardor",
    res1Grade: "A",
    res2Title: "История",
    res2Sub: "Qobuljonov Soxibjon",
    res2Grade: "A",
    res3Title: "Химия",
    res3Sub: "Xudoynazarova Barno",
    res3Grade: "A",
    res4Title: "SAT",
    res4Sub: "Sherzod Otaquziyev",
    res4Grade: "1410",

    // Contacts
    contactsBadge: "СВЯЗЬ С НАМИ",
    contactsTitle: "Контакты и локация в Бекабаде <span class=\"text-gradient-orange\">Stanford</span>",
    contactsDesc: "Приглашаем вас на персональную консультацию и тестирование текущего уровня в учебном центре Stanford в Бекабаде.",
    contactAddressLabel: "Адрес учебного центра",
    contactAddressVal: "г. Бекабад, Ташкентская область, Узбекистан",
    contactMetroHint: "Удобное расположение в центре города Бекабад",
    contactPhoneLabel: "Прямой телефон (звонок бесплатный)",
    contactHours: "Ежедневно: 08:30 – 21:00",
    contactEmailLabel: "Электронная почта",
    socialsLabel: "Официальные соцсети",

    // Form
    formTitle: "Быстрая запись на консультацию",
    formSubtitle: "Оставьте контактные данные для связи",
    formNameLabel: "Ваше имя",
    formNamePlaceholder: "Например, Арман",
    formPhoneLabel: "Номер телефона",
    formCourseLabel: "Интересующий курс",
    formCourseOptEnglish: "Английский язык (IELTS)",
    formCourseOptBioChem: "Биология и Химия (Медицинский)",
    formCourseOptMath: "Математика (SAT / Вступительные)",
    formCourseOptConsult: "Комплексная консультация",
    formSubmitBtn: "Записаться на бесплатный пробный урок",
    formConsent: "Нажимая кнопку, вы даете согласие на обработку персональных данных. Конфиденциальность гарантируется.",
    formSubmitting: "Отправка заявки...",
    formSuccessToast: "Заявка успешно принята! Координатор Stanford свяжется с вами в ближайшее время.",
    quickSuccessToast: "Спасибо за обращение! Наш менеджер перезвонит вам прямо сейчас.",

    // Modals
    modalClose: "Закрыть",
    enrollModalBadge: "STANFORD ACADEMY",
    enrollModalTitle: "Запись на курс",
    enrollModalDesc: "Заполните поля, чтобы закрепить за собой место в мини-группе",
    enrollModalNameLabel: "Имя и фамилия",
    enrollModalNamePlaceholder: "Ваше полное имя",
    enrollModalPhoneLabel: "Телефон для связи",
    enrollModalCourseLabel: "Выбранная дисциплина",
    enrollModalOptEnglish: "Английский язык & IELTS",
    enrollModalOptBioChem: "Биология и Химия (Медицинский трек)",
    enrollModalOptMath: "Математика (SAT / Вступительные)",
    enrollModalOptGeneral: "Индивидуальный подбор программы",
    enrollModalCommentLabel: "Пожелания или вопрос (необязательно)",
    enrollModalCommentPlaceholder: "Например: подготовка к сдаче IELTS в декабре",
    enrollModalSubmit: "Подтвердить запись",

    certModalBadge: "CERTIFIED",
    certModalTeacherPrefix: "Преподаватель:",
    certModalIssuerLabel: "Выдан организацией:",
    certModalYearLabel: "Год сертификации:",
    certModalStatusLabel: "Статус верификации:",
    certModalVerified: "Подтвержден",
    certModalCloseBtn: "Закрыть просмотр",

    resultModalScoreLabel: "Результат / Оценка:",
    resultModalBoardLabel: "Экзаменационная комиссия:",
    resultModalDetailLabel: "Детализация баллов:",
    resultModalCtaBtn: "Хочу такой же результат",
    resultModalCloseBtn: "Закрыть",

    // Footer
    footerSubtitle: "Учебный центр в Бекабаде",
    footerCopy: "© 2026 Учебный центр «STANFORD». Все права защищены.",
    footerPrivacy: "Политика конфиденциальности",
    footerTerms: "Договор оферты",
    mapPinLabel: "STANFORD CENTER"
  },

  en: {
    // Header & Navigation
    centerSubtitle: "Educational Center",
    pageTitle: "STANFORD Educational Center in Bekabad | English, IELTS, Math Courses",
    pageDescription: "Leading educational center STANFORD in Bekabad. High-yield IELTS preparation, advanced English, Mathematics, Biology & Chemistry courses.",
    navHome: "Home",
    navAbout: "About",
    navCourses: "Courses",
    navTeachers: "Faculty",
    navAlumni: "Alumni",
    navContacts: "Contacts",
    btnEnroll: "Enroll",
    themeToggleTitle: "Toggle theme (Light / Dark)",
    themeLight: "Light Theme",
    themeDark: "Dark Theme",
    langSelectTitle: "Select language",

    // Hero
    heroBadge: "Admission for the new academic semester is now open",
    heroTitlePrefix: "Your journey to world-class universities begins at",
    heroOffer: "A premier academic preparatory center for university applicants and high school students. Advanced <span class=\"text-neutral-900 dark:text-white font-medium\">English (IELTS)</span>, fundamental <span class=\"text-neutral-900 dark:text-white font-medium\">Biology & Chemistry</span> for medical tracks, and specialized <span class=\"text-neutral-900 dark:text-white font-medium\">Mathematics</span>.",
    heroCtaPrimary: "Book a Free Trial Lesson",
    heroCtaSecondary: "Explore Courses",
    heroStat1Label: "Admitted on full grants & scholarships",
    heroStat2Label: "Successful graduates of the center",
    heroStat3Label: "Average IELTS Band Score",
    heroStat4Label: "Years of academic leadership",
    heroStat4Val: "8+ yrs",

    // About
    aboutBadge: "ABOUT THE ACADEMY",
    aboutTitle: "Learning center<br /><span class=\"text-gradient-orange\">in Bekabad</span>",
    aboutDesc: "At Stanford, we help school students work through difficult topics and prepare for exams. We teach English, math, biology and chemistry.",
    aboutMissionBadge: "In class",
    aboutMissionText: "We explain a topic with examples, then work through exercises together.",
    aboutEnvBadge: "Before the exam",
    aboutEnvText: "We go over the exam format and give practice tests. After each test, we discuss mistakes and decide what to review.",
    aboutStatTeachers: "Explanation",
    aboutStatSupport: "Practice",
    aboutStatMock: "Review",

    // Courses
    coursesBadge: "ACADEMIC PROGRAMS",
    coursesTitle: "Curricula Engineered for <span class=\"text-gradient-orange\">Maximum Scores</span>",
    coursesDesc: "Intensive proprietary syllabus calibrated to the demands of contemporary international admissions tests.",
    coursesCardBtn: "Enroll in Program",
    
    // Course 1
    c1Track: "IELTS & General",
    c1Title: "English Language",
    c1Desc: "Comprehensive pathway from Beginner to Advanced (C1) plus a targeted sprint for IELTS 7.5–8.5+. Debate clubs with native speakers, academic writing workshops, and active listening drills.",
    c1DurLabel: "Duration:",
    c1DurVal: "3 – 9 months (3x/week, 90 mins)",
    c1ScoreLabel: "Result:",
    c1ScoreVal: "B2 or higher",

    // Course 2
    c2TopChoice: "Top Applicant Choice",
    c2Track: "Pre-Med Track",
    c2Title: "Biology & Chemistry",
    c2Desc: "Specialized preparatory track for future physicians, biomedical researchers, and pharmacologists. Advanced anatomy, human genetics, organic chemistry, problem-solving clinics, and lab practicums.",
    c2DurLabel: "Duration:",
    c2DurVal: "6 – 12 months (4x/week)",
    c2ScoreLabel: "Result:",
    c2ScoreVal: "B or higher",

    // Course 3
    c3Track: "SAT & Entrance",
    c3Title: "Mathematics",
    c3Desc: "Advanced high-tier mathematics: algebraic parameters, stereometry, combinatorics, probability theory, SAT Math prep, and entrance examinations for competitive STEM faculties (NU, HSE, MIPT).",
    c3DurLabel: "Duration:",
    c3DurVal: "4 – 8 months (3x/week, 90 mins)",
    c3ScoreLabel: "Average Score:",
    c3ScoreVal: "SAT 1200+",

    // History
    c4Track: "Humanities",
    c4Title: "History",
    c4Desc: "We explore key events, their causes and consequences. We use maps and timelines to understand when and where events took place.",
    c4DurLabel: "Duration:",
    c4DurVal: "2–4 months",
    c4ScoreLabel: "Result:",
    c4ScoreVal: "Certificate grade B or higher",
    coursePrev: "Previous course",
    courseNext: "Next course",



    // Teachers
    teachersBadge: "EXPERT FACULTY",
    teachersTitle: "Stanford <span class=\"text-gradient-orange\">Faculty Mentors</span>",
    teachersCountInfo: "Showing {shown} of {total} faculty members",
    teachersBtnLoadMore: "Show more",
    teachersCertHeader: "Credentials & Honors",
    teachersCertHint: "click for details",
    teachersCardBtn: "Book Lesson with Instructor",

    // Alumni
    alumniBadge: "SUCCESS STORIES",
    alumniTitle: "Pride of the Academy: <span class=\"text-gradient-orange\">Our Alumni</span>",
    alumniDesc: "Actual students admitted on major grants to top-tier international universities with outstanding scorecards.",
    alumniGrantLabel: "Grant",

    a1Name: "Alisher Seitkaliyev",
    a1Uni: "University of Toronto (Canada)",
    a1Quote: "“I trained in Alexander Gromov's IELTS intensive. In 5 months, my Writing jumped from 6.0 to 7.5, resulting in an overall 8.0. I secured admission to Computer Science with a substantial scholarship.”",
    a1Major: "Major: Computer Science",
    a1Grant: "$42,000 Grant Award",

    a2Name: "Kamilla Valiyeva",
    a2Uni: "State Medical Academy (Full Grant)",
    a2Quote: "“Thanks to Stanford’s Biology and Chemistry track, I consolidated high-level theory and laboratory problem sets. A 189 score allowed me to enter top medical school with 100% tuition coverage.”",
    a2Major: "General Medicine",
    a2Grant: "100% State Scholarship",

    a3Name: "Arman Zhumabekov",
    a3Uni: "KAIST (South Korea)",
    a3Quote: "“Mathematics at Stanford fundamentally transformed how I deconstruct problems. I achieved a perfect 800 in SAT Math and received a full presidential scholarship at KAIST.”",
    a3Major: "Mechanical Eng.",
    a3Grant: "Full Ride Scholarship",

    a4Name: "Diana Kim",
    a4Uni: "Erasmus University Rotterdam",
    a4Quote: "“An extraordinary academic environment and passionate mentoring. I prepared for Academic Speaking and scored an astonishing 8.5 overall! Currently studying International Economics in the Netherlands.”",
    a4Major: "Economics & Business",
    a4Grant: "Tuition Exemption",

    // Work Results / Proofs
    resultsBadge: "Graduates",
    resultsTitle: "Exam results",
    resultsDesc: "Select a card to view the result",
    res1Title: "Mathematics",
    res1Sub: "Abdumalikov Sardor",
    res1Grade: "A",
    res2Title: "History",
    res2Sub: "Qobuljonov Soxibjon",
    res2Grade: "A",
    res3Title: "Chemistry",
    res3Sub: "Xudoynazarova Barno",
    res3Grade: "A",
    res4Title: "SAT",
    res4Sub: "Sherzod Otaquziyev",
    res4Grade: "1410",

    // Contacts
    contactsBadge: "CONNECT WITH US",
    contactsTitle: "Bekabad Center <span class=\"text-gradient-orange\">Location</span>",
    contactsDesc: "We invite you for an academic consultation and diagnostic placement evaluation at Stanford Center in Bekabad.",
    contactAddressLabel: "Campus Address",
    contactAddressVal: "Bekabad city, Tashkent Region, Uzbekistan",
    contactMetroHint: "Convenient central location in Bekabad",
    contactPhoneLabel: "Direct Phone Line (Toll-Free)",
    contactHours: "Daily: 08:30 AM – 09:00 PM",
    contactEmailLabel: "Admissions Email",
    socialsLabel: "Official Social Channels",

    // Form
    formTitle: "Quick Consultation Booking",
    formSubtitle: "Leave your contact information — our advisor will reach out to you",
    formNameLabel: "Your Name",
    formNamePlaceholder: "e.g., Alexander",
    formPhoneLabel: "Phone Number",
    formCourseLabel: "Course of Interest",
    formCourseOptEnglish: "English Language (IELTS)",
    formCourseOptBioChem: "Biology & Chemistry (Pre-Med)",
    formCourseOptMath: "Mathematics (SAT / Entrance)",
    formCourseOptConsult: "Comprehensive Consultation",
    formSubmitBtn: "Book Free Trial Lesson",
    formConsent: "By submitting, you consent to the processing of personal data. Strict confidentiality is guaranteed.",
    formSubmitting: "Submitting request...",
    formSuccessToast: "Application successfully submitted! A Stanford admissions advisor will contact you shortly.",
    quickSuccessToast: "Thank you for reaching out! Our team is dialing your number right now.",

    // Modals
    modalClose: "Close",
    enrollModalBadge: "STANFORD ACADEMY",
    enrollModalTitle: "Course Enrollment",
    enrollModalDesc: "Secure your place in an exclusive cohort (limited to 6 students)",
    enrollModalNameLabel: "Full Name",
    enrollModalNamePlaceholder: "Your full name",
    enrollModalPhoneLabel: "Contact Phone",
    enrollModalCourseLabel: "Academic Program",
    enrollModalOptEnglish: "English Language & IELTS",
    enrollModalOptBioChem: "Biology & Chemistry (Pre-Med Track)",
    enrollModalOptMath: "Mathematics (SAT / University Entrance)",
    enrollModalOptGeneral: "Individual Custom Program",
    enrollModalCommentLabel: "Comments or Target Goals (optional)",
    enrollModalCommentPlaceholder: "e.g., IELTS exam scheduled for December",
    enrollModalSubmit: "Confirm Enrollment",

    certModalBadge: "VERIFIED CREDENTIAL",
    certModalTeacherPrefix: "Faculty Instructor:",
    certModalIssuerLabel: "Issuing Authority:",
    certModalYearLabel: "Certification Year:",
    certModalStatusLabel: "Verification Status:",
    certModalVerified: "Officially Verified",
    certModalCloseBtn: "Close Document",

    resultModalScoreLabel: "Score / Grade:",
    resultModalBoardLabel: "Examination Board:",
    resultModalDetailLabel: "Section Breakdown:",
    resultModalCtaBtn: "I Want The Same Result",
    resultModalCloseBtn: "Close",

    // Footer
    footerSubtitle: "Educational Center in Bekabad",
    footerCopy: "© 2026 STANFORD Educational Center. All rights reserved.",
    footerPrivacy: "Privacy Policy",
    footerTerms: "Terms of Service",
    mapPinLabel: "STANFORD CENTER"
  },

  uz: {
    // Header & Navigation
    centerSubtitle: "O'quv markazi",
    pageTitle: "STANFORD o'quv markazi Bekobod | Ingliz tili, IELTS, matematika va DTM kurslari",
    pageDescription: "Bekoboddagi yetakchi STANFORD o'quv markazi. Ingliz tili, IELTS, tibbiyot uchun biologiya-kimyo va oliy o'quv yurtlariga kirish uchun matematika kurslari.",
    navHome: "Bosh sahifa",
    navAbout: "Biz haqimizda",
    navCourses: "Kurslar",
    navTeachers: "O'qituvchilar",
    navAlumni: "Bitiruvchilar",
    navContacts: "Aloqa",
    btnEnroll: "Yozilish",
    themeToggleTitle: "Mavzuni almashtirish (Yorug' / Qorong'i)",
    themeLight: "Yorug' mavzu",
    themeDark: "Qorong'i mavzu",
    langSelectTitle: "Tilni tanlash",

    // Hero
    heroBadge: "Yangi akademik semestr uchun qabul ochiq",
    heroTitlePrefix: "Jahonning nufuzli oliygohlariga yo'lingiz",
    heroOffer: "Abituriyentlar va maktab o'quvchilari uchun premium o'quv markazi. Chuqurlashtirilgan <span class=\"text-neutral-900 dark:text-white font-medium\">ingliz tili (IELTS)</span>, tibbiyot oliygohlari uchun fundamental <span class=\"text-neutral-900 dark:text-white font-medium\">biologiya va kimyo</span>, hamda ixtisoslashtirilgan <span class=\"text-neutral-900 dark:text-white font-medium\">matematika</span>.",
    heroCtaPrimary: "Bepul sinov darsiga yozilish",
    heroCtaSecondary: "Kurslar bilan tanishish",
    heroStat1Label: "Davlat granti va budjetga kirish",
    heroStat2Label: "Muvaffaqiyatli bitiruvchilar soni",
    heroStat3Label: "O'rtacha IELTS natijasi",
    heroStat4Label: "Akademik yetakchilik tajribasi",
    heroStat4Val: "8+ yil",

    // About
    aboutBadge: "O'QUV MARKAZI HAQIDA",
    aboutTitle: "Bekoboddagi<br /><span class=\"text-gradient-orange\">o‘quv markazi</span>",
    aboutDesc: "Stanford markazida o‘quvchilarga murakkab mavzularni tushunishga va imtihonlarga tayyorlanishga yordam beramiz. Bizda ingliz tili, matematika, biologiya va kimyo fanlarini o‘rganish mumkin.",
    aboutMissionBadge: "Darsda",
    aboutMissionText: "Mavzuni misollar orqali tushuntiramiz, so‘ng topshiriqlarni birga bajaramiz.",
    aboutEnvBadge: "Imtihon oldidan",
    aboutEnvText: "Imtihon tartibini tushuntiramiz va sinov testlarini o‘tkazamiz. Testdan so‘ng xatolarni tahlil qilib, qaysi mavzularni takrorlash kerakligini aniqlaymiz.",
    aboutStatTeachers: "Mavzu izohi",
    aboutStatSupport: "Mashqlar",
    aboutStatMock: "Xatolar tahlili",

    // Courses
    coursesBadge: "O'QUV DASTURLARI",
    coursesTitle: "Maksimal ballarga erishish uchun <span class=\"text-gradient-orange\">kurslar</span>",
    coursesDesc: "Zamonaviy xalqaro va kirish imtihonlari talablariga to'liq moslashtirilgan intensiv mualliflik dasturlari.",
    coursesCardBtn: "Kursga yozilish",
    
    // Course 1
    c1Track: "IELTS & General",
    c1Title: "Ingliz tili",
    c1Desc: "Beginner darajasidan Advanced (C1) darajagacha kompleks tayyorgarlik va IELTS 7.5+ topshirishga yo'naltirilgan intensiv. Chet ellik ustozlar bilan Speaking Club, Academic Writing va Listening mashg'ulotlari.",
    c1DurLabel: "Davomiyligi:",
    c1DurVal: "3 – 9 oy (haftasiga 3 marta 90 daq)",
    c1ScoreLabel: "Natija:",
    c1ScoreVal: "B2 va undan yuqori",

    // Course 2
    c2TopChoice: "Abituriyentlar tanlovi",
    c2Track: "Tibbiyot yo'nalishi",
    c2Title: "Biologiya va Kimyo",
    c2Desc: "Bo'lajak shifokorlar, bioximiklar va farmatsevtlar uchun maxsus tayyorgarlik dasturi. Anatomiya, genetika, organik kimyo, murakkab hisob-kitob masalalari va laboratoriya mashg'ulotlari.",
    c2DurLabel: "Davomiyligi:",
    c2DurVal: "6 – 12 oy (haftasiga 4 marta)",
    c2ScoreLabel: "Natija:",
    c2ScoreVal: "B va undan yuqori",

    // Course 3
    c3Track: "SAT & Kirish imtihonlari",
    c3Title: "Matematika",
    c3Desc: "Eng yuqori darajadagi profilli matematika: parametrlar, stereometriya, kombinatorika, ehtimollar nazariyasi, SAT Math hamda texnika oliygohlariga (NU, O'zMU, MIPT, HSE) kirish imtihonlariga tayyorlov.",
    c3DurLabel: "Davomiyligi:",
    c3DurVal: "4 – 8 oy (haftasiga 3 marta 90 daq)",
    c3ScoreLabel: "O'rtacha ball:",
    c3ScoreVal: "SAT 1200+",

    // History
    c4Track: "Gumanitar fanlar",
    c4Title: "Tarix",
    c4Desc: "Muhim tarixiy voqealar, ularning sabablari va oqibatlarini o‘rganamiz. Xaritalar bilan ishlaymiz va voqealarni vaqt tartibida joylashtiramiz.",
    c4DurLabel: "Davomiyligi:",
    c4DurVal: "2–4 oy",
    c4ScoreLabel: "Natija:",
    c4ScoreVal: "B yoki undan yuqori darajadagi sertifikat",
    coursePrev: "Oldingi kurs",
    courseNext: "Keyingi kurs",



    // Teachers
    teachersBadge: "EKSPERT O'QITUVCHILAR",
    teachersTitle: "Stanford <span class=\"text-gradient-orange\">ustozlari</span>",
    teachersCountInfo: "{total} ustozdan {shown} tasi ko'rsatilmoqda",
    teachersBtnLoadMore: "Ko'proq ko'rsatish",
    teachersCertHeader: "Sertifikatlar va yutuqlar",
    teachersCertHint: "batafsil ma'lumot",
    teachersCardBtn: "Ustozga darsga yozilish",

    // Alumni
    alumniBadge: "MUVAFFAQIYAT HIKOYALARI",
    alumniTitle: "Markazimiz faxri: <span class=\"text-gradient-orange\">bitiruvchilarimiz</span>",
    alumniDesc: "Dunyoning yetakchi universitetlariga grant asosida qabul qilingan va eng yuqori ball to'plagan haqiqiy talabalar.",
    alumniGrantLabel: "Grant",

    a1Name: "Alisher Seitkaliyev",
    a1Uni: "University of Toronto (Kanada)",
    a1Quote: "«Aleksandr Gromovning IELTS intensiv kursida tahsil oldim. 5 oy ichida Writing balimni 6.0 dan 7.5 ga ko'tarib, umumiy 8.0 oldim. Computer Science fakultetiga grant bilan kirdim.»",
    a1Major: "Mutaxassislik: CS",
    a1Grant: "$42,000 Grant",

    a2Name: "Kamilla Valiyeva",
    a2Uni: "Davlat Tibbiyot Akademiyasi (Grant)",
    a2Quote: "«Stanforddagi biologiya va kimyo kursi yordamida bilimlarimni tizimlashtirdim va testlarni yechish tezligini oshirdim. 189 ball to'plab, eng yaxshi tibbiyot oliygohiga to'liq budjetga kirdim.»",
    a2Major: "Davolash ishi",
    a2Grant: "100% Davlat Granti",

    a3Name: "Arman Zhumabekov",
    a3Uni: "KAIST (Janubiy Koreya)",
    a3Quote: "«Stanforddagi matematika darslari masalalarni yechishga bo'lgan qarashimni o'zgartirdi. SAT Math bo'yicha maksimal 800 ball olib, Janubiy Koreyaning KAIST institutiga to'liq grantga kirdim.»",
    a3Major: "Mexanika muhandisligi",
    a3Grant: "To'liq Grant",

    a4Name: "Diana Kim",
    a4Uni: "Erasmus University Rotterdam",
    a4Quote: "«Ajoyib muhit va ustozlarning doimiy yordami. Academic Speakingga puxta tayyorlanib, 8.5 ball oldim! Hozirda Niderlandiyada International Business dasturida tahsil olyapman.»",
    a4Major: "Iqtisodiyot",
    a4Grant: "Budjet asosida qabul",

    // Work Results / Proofs
    resultsBadge: "Bitiruvchilar",
    resultsTitle: "Imtihon natijalari",
    resultsDesc: "Natijani ko‘rish uchun kartani bosing",
    res1Title: "Matematika",
    res1Sub: "Abdumalikov Sardor",
    res1Grade: "A",
    res2Title: "Tarix",
    res2Sub: "Qobuljonov Soxibjon",
    res2Grade: "A",
    res3Title: "Kimyo",
    res3Sub: "Xudoynazarova Barno",
    res3Grade: "A",
    res4Title: "SAT",
    res4Sub: "Sherzod Otaquziyev",
    res4Grade: "1410",

    // Contacts
    contactsBadge: "BIZ BILAN ALOQA",
    contactsTitle: "Bekoboddagi manzil va <span class=\"text-gradient-orange\">aloqa</span>",
    contactsDesc: "Sizni Bekoboddagi Stanford o'quv markazimizda shaxsiy konsultatsiya va bilim darajasini aniqlash testiga taklif qilamiz.",
    contactAddressLabel: "O'quv markazi manzili",
    contactAddressVal: "Bekobod shahri, Toshkent viloyati, O'zbekiston",
    contactMetroHint: "Bekobod markazida qulay joylashuv",
    contactPhoneLabel: "To'g'ridan-to'g'ri telefon (qo'ng'iroq bepul)",
    contactHours: "Har kuni: 08:30 – 21:00",
    contactEmailLabel: "Elektron pochta",
    socialsLabel: "Rasmiy ijtimoiy tarmoqlar",

    // Form
    formTitle: "Konsultatsiyaga tezkor yozilish",
    formSubtitle: "Aloqa ma'lumotlaringizni qoldiring — mutaxassisimiz siz bilan bog'lanadi",
    formNameLabel: "Ismingiz",
    formNamePlaceholder: "Masalan, Jasur",
    formPhoneLabel: "Telefon raqamingiz",
    formCourseLabel: "Qiziqtirgan kurs",
    formCourseOptEnglish: "Ingliz tili (IELTS)",
    formCourseOptBioChem: "Biologiya va Kimyo (Tibbiyot)",
    formCourseOptMath: "Matematika (SAT / Kirish)",
    formCourseOptConsult: "Umumiy konsultatsiya",
    formSubmitBtn: "Bepul sinov darsiga yozilish",
    formConsent: "Tugmani bosish orqali siz shaxsiy ma'lumotlarni qayta ishlashga rozilik bildirasiz. Maxfiylik kafolatlanadi.",
    formSubmitting: "So'rov yuborilmoqda...",
    formSuccessToast: "Arizangiz muvaffaqiyatli qabul qilindi! Stanford koordinatori tez orada siz bilan bog'lanadi.",
    quickSuccessToast: "Murojaatingiz uchun rahmat! Mutaxassisimiz hoziroq sizga qo'ng'iroq qiladi.",

    // Modals
    modalClose: "Yopish",
    enrollModalBadge: "STANFORD AKADEMIYASI",
    enrollModalTitle: "Kursga yozilish",
    enrollModalDesc: "Mini-guruhda o'z o'rningizni band qilish uchun ma'lumotlarni to'ldiring",
    enrollModalNameLabel: "Ism va familiya",
    enrollModalNamePlaceholder: "To'liq ismingiz",
    enrollModalPhoneLabel: "Aloqa uchun telefon",
    enrollModalCourseLabel: "Tanlangan yo'nalish",
    enrollModalOptEnglish: "Ingliz tili & IELTS",
    enrollModalOptBioChem: "Biologiya va Kimyo (Tibbiyot yo'nalishi)",
    enrollModalOptMath: "Matematika (SAT / Kirish imtihonlari)",
    enrollModalOptGeneral: "Shaxsiy dastur tanlash",
    enrollModalCommentLabel: "Istak yoki savolingiz (ixtiyoriy)",
    enrollModalCommentPlaceholder: "Masalan: dekabr oyida IELTS topshirishga tayyorgarlik",
    enrollModalSubmit: "Yozilishni tasdiqlash",

    certModalBadge: "TASDIQLANGAN",
    certModalTeacherPrefix: "O'qituvchi:",
    certModalIssuerLabel: "Bergan tashkilot:",
    certModalYearLabel: "Sertifikat yili:",
    certModalStatusLabel: "Tekshiruv holati:",
    certModalVerified: "Rasman tasdiqlangan",
    certModalCloseBtn: "Yopish",

    resultModalScoreLabel: "Natija / Ball:",
    resultModalBoardLabel: "Imtihon komissiyasi:",
    resultModalDetailLabel: "Ballar tafsiloti:",
    resultModalCtaBtn: "Men ham shunday natija xohlayman",
    resultModalCloseBtn: "Yopish",

    // Footer
    footerSubtitle: "Bekoboddagi o'quv markazi",
    footerCopy: "© 2026 «STANFORD» o'quv markazi. Barcha huquqlar himoyalangan.",
    footerPrivacy: "Maxfiylik siyosati",
    footerTerms: "Ommaviy oferta",
    mapPinLabel: "STANFORD CENTER"
  }
};

// Teacher data across 3 languages
const multilingualTeachers = {
  "ru": [
    {
      "id": 1,
      "name": "Sulaymonov Bobur",
      "subject": "Математика и SAT",
      "course": "math",
      "experience": "10+ лет опыта",
      "badgeText": "Математика и SAT • 10+ лет опыта",
      "initials": "SB",
      "photo": "",
      "certificates": []
    },
    {
      "id": 2,
      "name": "Tursunmurodova Saida",
      "subject": "Английский язык",
      "course": "english",
      "experience": "5+ лет опыта",
      "badgeText": "Английский язык • 5+ лет опыта",
      "initials": "TS",
      "photo": "",
      "certificates": []
    },
    {
      "id": 3,
      "name": "To’lkunov Bobur",
      "subject": "История",
      "course": "history",
      "experience": "2+ года опыта",
      "badgeText": "История • 2+ года опыта",
      "initials": "TB",
      "photo": "",
      "certificates": []
    },
    {
      "id": 4,
      "name": "Turobov Jo’shqin",
      "subject": "Химия",
      "course": "biochem",
      "experience": "15+ лет опыта",
      "badgeText": "Химия • 15+ лет опыта",
      "initials": "TJ",
      "photo": "",
      "certificates": []
    },
    {
      "id": 5,
      "name": "Temirova Abera",
      "subject": "Биология",
      "course": "biochem",
      "experience": "8+ лет опыта",
      "badgeText": "Биология • 8+ лет опыта",
      "initials": "TA",
      "photo": "",
      "certificates": []
    }
  ],
  "en": [
    {
      "id": 1,
      "name": "Sulaymonov Bobur",
      "subject": "Mathematics & SAT",
      "course": "math",
      "experience": "10+ years of experience",
      "badgeText": "Mathematics & SAT • 10+ years of experience",
      "initials": "SB",
      "photo": "",
      "certificates": []
    },
    {
      "id": 2,
      "name": "Tursunmurodova Saida",
      "subject": "English",
      "course": "english",
      "experience": "5+ years of experience",
      "badgeText": "English • 5+ years of experience",
      "initials": "TS",
      "photo": "",
      "certificates": []
    },
    {
      "id": 3,
      "name": "To’lkunov Bobur",
      "subject": "History",
      "course": "history",
      "experience": "2+ years of experience",
      "badgeText": "History • 2+ years of experience",
      "initials": "TB",
      "photo": "",
      "certificates": []
    },
    {
      "id": 4,
      "name": "Turobov Jo’shqin",
      "subject": "Chemistry",
      "course": "biochem",
      "experience": "15+ years of experience",
      "badgeText": "Chemistry • 15+ years of experience",
      "initials": "TJ",
      "photo": "",
      "certificates": []
    },
    {
      "id": 5,
      "name": "Temirova Abera",
      "subject": "Biology",
      "course": "biochem",
      "experience": "8+ years of experience",
      "badgeText": "Biology • 8+ years of experience",
      "initials": "TA",
      "photo": "",
      "certificates": []
    }
  ],
  "uz": [
    {
      "id": 1,
      "name": "Sulaymonov Bobur",
      "subject": "Matematika va SAT",
      "course": "math",
      "experience": "10+ yillik tajriba",
      "badgeText": "Matematika va SAT • 10+ yillik tajriba",
      "initials": "SB",
      "photo": "",
      "certificates": []
    },
    {
      "id": 2,
      "name": "Tursunmurodova Saida",
      "subject": "Ingliz tili",
      "course": "english",
      "experience": "5+ yillik tajriba",
      "badgeText": "Ingliz tili • 5+ yillik tajriba",
      "initials": "TS",
      "photo": "",
      "certificates": []
    },
    {
      "id": 3,
      "name": "To’lkunov Bobur",
      "subject": "Tarix",
      "course": "history",
      "experience": "2+ yillik tajriba",
      "badgeText": "Tarix • 2+ yillik tajriba",
      "initials": "TB",
      "photo": "",
      "certificates": []
    },
    {
      "id": 4,
      "name": "Turobov Jo’shqin",
      "subject": "Kimyo",
      "course": "biochem",
      "experience": "15+ yillik tajriba",
      "badgeText": "Kimyo • 15+ yillik tajriba",
      "initials": "TJ",
      "photo": "",
      "certificates": []
    },
    {
      "id": 5,
      "name": "Temirova Abera",
      "subject": "Biologiya",
      "course": "biochem",
      "experience": "8+ yillik tajriba",
      "badgeText": "Biologiya • 8+ yillik tajriba",
      "initials": "TA",
      "photo": "",
      "certificates": []
    }
  ]
};

// Export to window
window.translations = translations;
window.multilingualTeachers = multilingualTeachers;

