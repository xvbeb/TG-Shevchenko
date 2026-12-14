const tg = window.Telegram?.WebApp;

const SCREEN_META = {
  home: { titleKey: "screenHome", eyebrow: "homeCaption" },
  library: { titleKey: "screenLibrary", eyebrow: "libraryCaption" },
  reader: { titleKey: "screenReader", eyebrow: "readerCaption" },
  progress: { titleKey: "screenProgress", eyebrow: "progressCaption" },
  settings: { titleKey: "screenSettings", eyebrow: "settingsCaption" },
};const I18N = {
  uk: {
    screenHome: "Додому",
    allTitles: "Усі книжки",
    thisWeek: "Цей тиждень",
    daysRead: "Днів читання",
    readingNow: "Зараз читаю",
    dayDone: "Сьогодні день зараховано",
    dayPending: "Почитай сьогодні, щоб зарахувати день",
    typeSample: "За вікном стихав дощ. Час відкрити книжку.",
    zonesTitle: "Показувати зони гортання",
    deviceHint: "Параметри читання зберігаються на цьому пристрої.",
    localActivity: "Тут з’являться твої дні читання.",
    librarySearch: "Назва або автор",
    noMatches: "Книжок не знайдено",
    bookLength: "{count} фрагм.",
    screenLibrary: "Бібліотека",
    screenReader: "Читання",
    screenProgress: "Прогрес",
    screenSettings: "Налаштування",
    homeHeroTitle: "Повернімося до книжки без ривка",
    homeHeroBody: "Один маленький фрагмент вже рахується доброю сесією.",
    welcomeDefault: "Ласкаво просимо",
    greeting: "Привіт, {name}",
    continueLabel: "Продовжити читання",
    continueButton: "Читати",
    quickSessionButton: "3 хвилини",
    noBookTitle: "Книжку ще не вибрано",
    noBookMeta: "Завантаж книжку або вибери її в бібліотеці.",
    continueMeta: "{current} із {total} фрагментів",
    welcomeBonusLabel: "Що було раніше",
    aiRecap: "AI-переказ",
    peopleTitle: "Хто є хто",
    storyTitle: "Події сюжету",
    ideasTitle: "Головні ідеї",
    keyPoints: "Ключові думки",
    events: "Події",
    expandAll: "Розгорнути всі",
    collapseAll: "Згорнути всі",
    retry: "Спробувати ще",
    searchBook: "Пошук у книжці",
    welcomeFallback: "Тут буде коротке нагадування перед поверненням.",
    welcomeLoading: "Генерую коротке нагадування...",
    welcomeLoadError: "Не вдалося завантажити нагадування. Можна спокійно продовжувати читання.",
    unknownCharacter: "Персонаж",
    recentBooks: "На полиці",
    allBooks: "Усі",
    importLabel: "Імпорт",
    addBook: "Додати книжку",
    importHint: "TXT, EPUB, FB2 або .fb2.zip. PDF відкладемо на потім.",
    chooseFile: "Вибрати файл",
    titlePlaceholder: "Назва, якщо потрібно",
    uploading: "Завантаження",
    uploadButton: "Завантажити",
    editBook: "Редагувати",
    editBookTitle: "Книжка",
    editTitleLabel: "Назва",
    editAuthorLabel: "Автор",
    editCoverLabel: "Обкладинка",
    removeCover: "Прибрати обкладинку",
    cancel: "Скасувати",
    saveChanges: "Зберегти",
    bookUpdated: "Книжку оновлено.",
    loadingTitle: "Збираю тихе місце для читання",
    loadingLine1: "Перевіряю книжки",
    loadingLine2: "Згадую прогрес",
    loadingLine3: "Готую мʼякий вхід",
    streakDone: "День зараховано",
    streakDays: "{count} дн.",
    libraryTitle: "Бібліотека",
    readerLabel: "Книжка",
    chooseBook: "Вибери книжку",
    searchPlaceholder: "Слово або номер фрагмента",
    searchButton: "Знайти",
    readerEmpty: "Вибери книжку в бібліотеці або завантаж новий файл.",
    readerInitial: "Тут з'явиться один невеликий абзац. Без гонитви, без тиску.",
    classicReadMode: "Класичне читання",
    classicReadModeHint: "Основний режим: сторінки, розділи, примітки й спокійне читання",
    quickFragmentLabel: "Короткий фрагмент",
    quickFragmentTitle: "Мʼякий режим",
    quickFragmentPill: "Без ривка",
    nextQuickFragment: "Ще фрагмент",
    bonusQuick: "Швидко",
    bonusFiction: "Сюжет",
    bonusNonfiction: "Ідеї",
    bonusCharacters: "Персонажі",
    exitClassicReadMode: "Вийти з читання",
    saveAndExit: "Зберегти й вийти",
    streakLabel: "Днів поспіль",
    streakZero: "0 днів",
    streakOne: "1 день",
    streakHint: "Повернення важливіше за ідеальну серію.",
    sessionsLabel: "Сесії",
    sessionsHint: "Короткі підходи теж рахуються.",
    chunksLabel: "Фрагменти",
    chunksHint: "Малі кроки, менше тертя.",
    recentActivity: "Нещодавня активність",
    languageLabel: "Мова",
    languageTitle: "Мова інтерфейсу",
    textSizeLabel: "Розмір тексту",
    comfortableText: "Комфортний",
    themeLabel: "Тема",
    themeAuto: "Системна / Telegram",
    chunkSizeLabel: "Розмір фрагмента",
    oneParagraph: "Один абзац",
    focusHint: "Сторінки, розділи й спокійне читання",
    soon: "Скоро",
    navHome: "Додому",
    navLibrary: "Бібліотека",
    navReader: "Читання",
    navProgress: "Прогрес",
    navSettings: "Налаштування",
    refresh: "Оновити",
    previousChunk: "Попередній фрагмент",
    nextChunk: "Наступний фрагмент",
    toggleReaderOverlay: "Показати налаштування читання",
    readerClose: "Закрити",
    readerFontDown: "Зменшити шрифт",
    readerFontUp: "Збільшити шрифт",
    readerThemeDark: "Темна",
    readerThemeBlack: "Чорна",
    readerThemeSepia: "Сепія",
    readerModePage: "Сторінки",
    readerModeChunk: "Фрагменти",
    readerZones: "Зони",
    readerZonesOff: "Сховати зони",
    readerVisualProgress: "{page} / {loaded} · фрагм. {chunk}/{total}",
    recapDepth: "Тип нагадування",
    closeRecap: "Закрити переказ",
    mainNav: "Головна навігація",
    weekDays: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Нд"],
    emptyLibrary: "Поки порожньо. Додай книжку, і вона з'явиться тут.",
    authorUnknown: "Автор не вказаний",
    compactBookMeta: "{author} · {chunks} фрагм.",
    libraryBookMeta: "{author} · {words} слів",
    libraryCurrentMeta: "{author} · зараз {current}/{total}",
    uploadNoFile: "Вибери TXT, EPUB або FB2 файл",
    selectedFile: "Вибрано файл",
    selectedFileHint: "Натисни “Завантажити”, щоб додати книжку.",
    uploaded: "Завантажено",
    addedBook: "Додано книжку: {title}",
    chooseBookNotice: "Спочатку вибери книжку",
    savedPlace: "Збережено місце: {title}, фрагмент {chunk}",
    finishedBook: "Ти дочитав(ла) книжку! Це було не про швидкість, а про повернення.",
    savedNotice: "Збережено. Можна спокійно повернутися пізніше.",
    sessionStarted: "Почато спокійну сесію на {minutes} хвилини",
    sessionNotice: "{minutes} хвилини. Один фрагмент уже достатньо.",
    progressChunk: "Фрагмент {page} · {words} слів",
    uploadFailed: "Завантаження не вдалося",
    uploadAborted: "Завантаження скасовано",
    invalidUploadResponse: "Відповідь upload не є валідним JSON",
    unnamedBook: "Без назви",
    telegramUserLabel: "Користувач Telegram",
    activityEmpty: "Тут зʼявляться мʼякі позначки: сесії, збереження й повернення до книжки.",
    languageError: "Не вдалося зберегти мову. Спробуй ще раз.",
    weekLabel: "Дні тижня",
    chunkNav: "Навігація фрагментами",
    note: "Примітка",
    localReader: "Локальний читач",
    requestFailed: "Не вдалося виконати запит ({status}).",
    homeCaption: "ТГ Шевченко",
    libraryCaption: "Хмарні книжки",
    readerCaption: "Класичне читання",
    progressCaption: "Мʼякий темп",
    settingsCaption: "Комфорт читання",
  },
  ru: {
    screenHome: "Домой",
    allTitles: "Все книги",
    thisWeek: "Эта неделя",
    daysRead: "Дней чтения",
    readingNow: "Сейчас читаю",
    dayDone: "Сегодняшний день засчитан",
    dayPending: "Почитай сегодня, чтобы засчитать день",
    typeSample: "За окном стихал дождь. Пора открыть книгу.",
    zonesTitle: "Показывать зоны перелистывания",
    deviceHint: "Настройки чтения сохраняются на этом устройстве.",
    localActivity: "Здесь появятся твои дни чтения.",
    librarySearch: "Название или автор",
    noMatches: "Книг не найдено",
    bookLength: "{count} фрагм.",
    screenLibrary: "Библиотека",
    screenReader: "Чтение",
    screenProgress: "Прогресс",
    screenSettings: "Настройки",
    homeHeroTitle: "Вернёмся к книге без спешки",
    homeHeroBody: "Даже один короткий фрагмент — уже хорошая сессия.",
    welcomeDefault: "Добро пожаловать",
    greeting: "Привет, {name}",
    continueLabel: "Продолжить чтение",
    continueButton: "Читать",
    quickSessionButton: "3 минуты",
    noBookTitle: "Книга пока не выбрана",
    noBookMeta: "Загрузи книгу или выбери её в библиотеке.",
    continueMeta: "{current} из {total} фрагментов",
    welcomeBonusLabel: "Что было раньше",
    aiRecap: "AI-пересказ",
    peopleTitle: "Кто есть кто",
    storyTitle: "Сюжет книги",
    ideasTitle: "Главные идеи",
    keyPoints: "Ключевые мысли",
    events: "События",
    expandAll: "Раскрыть все",
    collapseAll: "Свернуть все",
    retry: "Попробовать ещё",
    searchBook: "Поиск по книге",
    welcomeFallback: "Здесь будет короткое напоминание перед возвращением.",
    welcomeLoading: "Готовлю короткое напоминание…",
    welcomeLoadError: "Не удалось загрузить напоминание. Можно продолжить чтение.",
    unknownCharacter: "Персонаж",
    recentBooks: "На полке",
    allBooks: "Все",
    importLabel: "Импорт",
    addBook: "Добавить книгу",
    importHint: "TXT, EPUB, FB2 или .fb2.zip. PDF отложим на потом.",
    chooseFile: "Выбрать файл",
    titlePlaceholder: "Название, если нужно",
    uploading: "Загрузка",
    uploadButton: "Загрузить",
    editBook: "Редактировать",
    editBookTitle: "Книга",
    editTitleLabel: "Название",
    editAuthorLabel: "Автор",
    editCoverLabel: "Обложка",
    removeCover: "Убрать обложку",
    cancel: "Отмена",
    saveChanges: "Сохранить",
    bookUpdated: "Книга обновлена.",
    loadingTitle: "Готовлю место для чтения",
    loadingLine1: "Проверяю книги",
    loadingLine2: "Восстанавливаю прогресс",
    loadingLine3: "Открываю библиотеку",
    streakDone: "День засчитан",
    streakDays: "{count} дн.",
    libraryTitle: "Библиотека",
    readerLabel: "Книга",
    chooseBook: "Выбери книгу",
    searchPlaceholder: "Слово или номер фрагмента",
    searchButton: "Найти",
    readerEmpty: "Выбери книгу в библиотеке или загрузи новый файл.",
    readerInitial: "Здесь появится один небольшой абзац. Без гонки, без давления.",
    classicReadMode: "Классическое чтение",
    classicReadModeHint: "Основной режим: страницы, главы, сноски и спокойное чтение",
    quickFragmentLabel: "Короткий фрагмент",
    quickFragmentTitle: "Спокойное чтение",
    quickFragmentPill: "Без спешки",
    nextQuickFragment: "Ещё фрагмент",
    bonusQuick: "Кратко",
    bonusFiction: "Сюжет",
    bonusNonfiction: "Идеи",
    bonusCharacters: "Персонажи",
    exitClassicReadMode: "Выйти из чтения",
    saveAndExit: "Сохранить и выйти",
    streakLabel: "Дни подряд",
    streakZero: "0 дней",
    streakOne: "1 день",
    streakHint: "Возвращение важнее идеальной серии.",
    sessionsLabel: "Сессии",
    sessionsHint: "Короткие заходы тоже считаются.",
    chunksLabel: "Фрагменты",
    chunksHint: "Читай понемногу в своём темпе.",
    recentActivity: "Недавняя активность",
    languageLabel: "Язык",
    languageTitle: "Язык интерфейса",
    textSizeLabel: "Размер текста",
    comfortableText: "Комфортный",
    themeLabel: "Тема",
    themeAuto: "Системная / Telegram",
    chunkSizeLabel: "Размер фрагмента",
    oneParagraph: "Один абзац",
    focusHint: "Страницы, главы и спокойное чтение",
    soon: "Скоро",
    navHome: "Домой",
    navLibrary: "Библиотека",
    navReader: "Чтение",
    navProgress: "Прогресс",
    navSettings: "Настройки",
    refresh: "Обновить",
    previousChunk: "Предыдущий фрагмент",
    nextChunk: "Следующий фрагмент",
    toggleReaderOverlay: "Показать настройки чтения",
    readerClose: "Закрыть",
    readerFontDown: "Уменьшить шрифт",
    readerFontUp: "Увеличить шрифт",
    readerThemeDark: "Тёмная",
    readerThemeBlack: "Чёрная",
    readerThemeSepia: "Сепия",
    readerModePage: "Страницы",
    readerModeChunk: "Фрагменты",
    readerZones: "Зоны",
    readerZonesOff: "Скрыть зоны",
    readerVisualProgress: "Стр. {page}/{loaded} · фрагм. {chunk}/{total}",
    recapDepth: "Тип напоминания",
    closeRecap: "Закрыть пересказ",
    mainNav: "Главная навигация",
    weekDays: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"],
    emptyLibrary: "Пока пусто. Добавь книгу, и она появится здесь.",
    authorUnknown: "Автор не указан",
    compactBookMeta: "{author} · {chunks} фрагм.",
    libraryBookMeta: "{author} · {words} слов",
    libraryCurrentMeta: "{author} · сейчас {current}/{total}",
    uploadNoFile: "Выбери TXT, EPUB или FB2 файл",
    selectedFile: "Выбран файл",
    selectedFileHint: "Нажми «Загрузить», чтобы добавить книгу.",
    uploaded: "Загружено",
    addedBook: "Добавлена книга: {title}",
    chooseBookNotice: "Сначала выбери книгу",
    savedPlace: "Сохранено место: {title}, фрагмент {chunk}",
    finishedBook: "Книга прочитана! Поздравляем!",
    savedNotice: "Сохранено. Можно спокойно вернуться позже.",
    sessionStarted: "Начата спокойная сессия на {minutes} минуты",
    sessionNotice: "{minutes} минуты. Хватит даже одного фрагмента.",
    progressChunk: "Фрагмент {page} · {words} слов",
    uploadFailed: "Не удалось загрузить файл",
    uploadAborted: "Загрузка отменена",
    invalidUploadResponse: "Не удалось прочитать ответ сервера",
    unnamedBook: "Без названия",
    telegramUserLabel: "Пользователь Telegram",
    activityEmpty: "Здесь появятся сессии, сохранения и возвращения к книге.",
    languageError: "Не удалось сохранить язык. Попробуй ещё раз.",
    weekLabel: "Дни недели",
    chunkNav: "Навигация по фрагментам",
    note: "Сноска",
    localReader: "Местный читатель",
    requestFailed: "Не удалось выполнить запрос ({status}).",
    homeCaption: "ТГ Шевченко",
    libraryCaption: "Книги в облаке",
    readerCaption: "Классическое чтение",
    progressCaption: "В своём темпе",
    settingsCaption: "Комфорт чтения",
  },
};



const state = {
  screen: "home",
  language: "uk",
  currentUser: null,
  displayName: "",
  books: [],
  activeBook: null,
  activeBookDetail: null,
  currentChunkIndex: 0,
  totalChunks: 0,
  currentChunk: null,
  welcomeBonus: "",
  welcomeBonusPayload: null,
  welcomeBonusLoading: false,
  welcomeBonusType: "quick",
  activeSessionId: null,
  chunkCache: new Map(),
  searchResults: [],
  streakStatus: null,
  editBook: null,
  readerControlsVisible: false,
  readerOverlayTimer: null,
  readerSettings: {
    fontStep: 0,
    theme: "dark",
    mode: "page",
    showZones: false,
  },
  readerPages: [],
  readerLoadedChunks: [],
  readerPageCursor: 0,
  readerBufferedFromChunkIndex: null,
  readerBufferedUntilChunkIndex: -1,
  readerPrefetchPromise: null,
  readerReflowTimer: null,
  readerMeasure: null,
  readerLayoutVersion: 0,
  readerRangeSize: 32,
  readerPrefetchThreshold: 7,
  uploadProgress: 0,
  isUploading: false,
  isEditingBook: false,
  activity: [],
};

const els = {
  appShell: document.querySelector(".app-shell"),
  topbar: document.querySelector(".app-topbar"),
  screenTitle: document.querySelector("#screenTitle"),
  topEyebrow: document.querySelector("#topEyebrow"),
  refreshBooks: document.querySelector("#refreshBooks"),
  librarySearch: document.querySelector("#librarySearch"),
  addToggle: document.querySelector("#addToggle"),
  importPanel: document.querySelector("#importPanel"),
  continueTitle: document.querySelector("#continueTitle"),
  continueMeta: document.querySelector("#continueMeta"),
  continueReading: document.querySelector("#continueReading"),
  quickSession: document.querySelector("#quickSession"),
  welcomePreviewCard: document.querySelector("#welcomePreviewCard"),
  welcomePreview: document.querySelector("#welcomePreview"),
  readerPreview: document.querySelector("#readerPreview"),
  readerAuthor: document.querySelector("#readerAuthor"),
  toggleSearch: document.querySelector("#toggleSearch"),
  readerSearch: document.querySelector("#readerSearch"),
  recapContinue: document.querySelector("#recapContinue"),
  recapScroll: document.querySelector(".recap-scroll"),
  recapBook: document.querySelector("#recapBook"),
  recentBooks: document.querySelector("#recentBooks"),
  bookFile: document.querySelector("#bookFile"),
  bookTitle: document.querySelector("#bookTitle"),
  appLoading: document.querySelector("#appLoading"),
  loadingLines: document.querySelectorAll(".loading-line"),
  uploadStatus: document.querySelector("#uploadStatus"),
  uploadProgress: document.querySelector("#uploadProgress"),
  uploadProgressFill: document.querySelector("#uploadProgressFill"),
  uploadProgressValue: document.querySelector("#uploadProgressValue"),
  uploadBook: document.querySelector("#uploadBook"),
  editBookDialog: document.querySelector("#editBookDialog"),
  editBookForm: document.querySelector("#editBookForm"),
  editBookHeading: document.querySelector("#editBookHeading"),
  editTitle: document.querySelector("#editTitle"),
  editAuthor: document.querySelector("#editAuthor"),
  editCover: document.querySelector("#editCover"),
  editRemoveCover: document.querySelector("#editRemoveCover"),
  closeEditBook: document.querySelector("#closeEditBook"),
  cancelEditBook: document.querySelector("#cancelEditBook"),
  saveBookEdit: document.querySelector("#saveBookEdit"),
  booksList: document.querySelector("#booksList"),
  bookCount: document.querySelector("#bookCount"),
  bookMeta: document.querySelector("#bookMeta"),
  progressMeta: document.querySelector("#progressMeta"),
  progressFill: document.querySelector("#progressFill"),
  readerSearchInput: document.querySelector("#readerSearchInput"),
  readerSearchButton: document.querySelector("#readerSearchButton"),
  readerSearchResults: document.querySelector("#readerSearchResults"),
  chunkText: document.querySelector("#chunkText"),
  chunkTextValue: document.querySelector("#chunkTextValue"),
  chunkPreviousButton: document.querySelector("#chunkPreviousButton"),
  chunkNextButton: document.querySelector("#chunkNextButton"),
  welcomeBonus: document.querySelector("#welcomeBonus"),
  welcomeBonusText: document.querySelector("#welcomeBonusText"),
  welcomeBonusLoader: document.querySelector("#welcomeBonusLoader"),
  toggleWelcomeBonus: document.querySelector("#toggleWelcomeBonus"),
  closeWelcomeBonus: document.querySelector("#closeWelcomeBonus"),
  depthButtons: document.querySelectorAll(".depth-button"),
  tapPreviousChunk: document.querySelector("#tapPreviousChunk"),
  toggleReaderOverlay: document.querySelector("#toggleReaderOverlay"),
  tapNextChunk: document.querySelector("#tapNextChunk"),
  saveStop: document.querySelector("#saveStop"),
  exitFocusMode: document.querySelector("#exitFocusMode"),
  readerOverlay: document.querySelector("#readerOverlay"),
  overlayExit: document.querySelector("#overlayExit"),
  overlaySave: document.querySelector("#overlaySave"),
  readerProgressText: document.querySelector("#readerProgressText"),
  readerProgressMiniFill: document.querySelector("#readerProgressMiniFill"),
  readerFontDown: document.querySelector("#readerFontDown"),
  readerFontUp: document.querySelector("#readerFontUp"),
  readerThemeToggle: document.querySelector("#readerThemeToggle"),
  readerModeToggle: document.querySelector("#readerModeToggle"),
  readerZonesToggle: document.querySelector("#readerZonesToggle"),
  classicReadModeButton: document.querySelector("#classicReadModeButton"),
  streakValue: document.querySelector("#streakValue"),
  streakToast: document.querySelector("#streakToast"),
  streakToastText: document.querySelector("#streakToastText"),
  weekStreak: document.querySelector("#weekStreak"),
  sessionsValue: document.querySelector("#sessionsValue"),
  daysValue: document.querySelector("#daysValue"),
  activityList: document.querySelector("#activityList"),
  telegramUserInfo: document.querySelector("#telegramUserInfo"),
  navItems: document.querySelectorAll(".nav-item"),
  screens: document.querySelectorAll(".screen"),
  screenLinks: document.querySelectorAll("[data-go-screen]"),
};

function authHeaders() {
  if (tg?.initData) {
    return { Authorization: `Bearer ${tg.initData}` };
  }
  return {
    "X-Telegram-User-Id": "dev-user-1",
    "X-Telegram-Username": "local_reader",
  };
}

async function api(path, options = {}) {
  const headers = { ...authHeaders(), ...(options.headers || {}) };
  const response = await fetch(path, { ...options, headers });
  if (!response.ok) {
    throw new Error(t("requestFailed", { status: response.status }));
  }
  return response.json();
}

async function apiForm(path, form, options = {}) {
  const response = await fetch(path, {
    method: options.method || "POST",
    body: form,
    headers: { ...authHeaders(), ...(options.headers || {}) },
  });
  if (!response.ok) {
    throw new Error(t("requestFailed", { status: response.status }));
  }
  return response.json();
}

function t(key, params = {}) {
  const template = I18N[state.language][key] ?? key;
  if (Array.isArray(template)) return template;
  return Object.entries(params).reduce((text, [name, value]) => text.replaceAll(`{${name}}`, value), template);
}

const languageSelect = document.querySelector("#languageSelect");
const languageKey = `tgsh.language.${tg?.initDataUnsafe?.user?.id || "local"}`;

function setLanguage(language) {
  state.language = language === "ru" ? "ru" : "uk";
  languageSelect.value = state.language;
  document.documentElement.lang = state.language;
  try { localStorage.setItem(languageKey, state.language); } catch {}
  els.topEyebrow.textContent = t(SCREEN_META[state.screen].eyebrow);
  document.querySelector(".chunk-navigation").setAttribute("aria-label", t("chunkNav"));
  els.weekStreak.setAttribute("aria-label", t("weekLabel"));
  els.closeEditBook.setAttribute("aria-label", t("readerClose"));
  applyTranslations();
}

function applyTranslations() {
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  els.bookTitle.placeholder = t("titlePlaceholder");
  els.readerSearchInput.placeholder = t("searchPlaceholder");
  els.readerSearchInput.setAttribute("aria-label", t("searchBook"));
  els.toggleSearch.setAttribute("aria-label", t("searchBook"));
  els.refreshBooks.title = t("refresh");
  els.refreshBooks.setAttribute("aria-label", t("refresh"));
  els.tapPreviousChunk.setAttribute("aria-label", t("previousChunk"));
  els.tapNextChunk.setAttribute("aria-label", t("nextChunk"));
  els.chunkPreviousButton.textContent = t("previousChunk");
  els.chunkNextButton.textContent = t("nextQuickFragment");
  els.toggleReaderOverlay.setAttribute("aria-label", t("toggleReaderOverlay"));
  els.readerFontDown.setAttribute("aria-label", t("readerFontDown"));
  els.readerFontUp.setAttribute("aria-label", t("readerFontUp"));
  document.querySelector(".depth-control")?.setAttribute("aria-label", t("recapDepth"));
  els.closeWelcomeBonus.setAttribute("aria-label", t("closeRecap"));
  document.querySelector(".bottom-nav")?.setAttribute("aria-label", t("mainNav"));
  els.librarySearch.placeholder = t("librarySearch");
  els.librarySearch.setAttribute("aria-label", t("librarySearch"));
  els.addToggle.setAttribute("aria-label", t("addBook"));
  els.addToggle.title = t("addBook");
  const meta = SCREEN_META[state.screen];
  els.screenTitle.textContent = state.screen === "home" && state.displayName
    ? t("greeting", { name: state.displayName.split(" ")[0] })
    : t(meta.titleKey);
  renderAll();
  applyReaderSettings();
}

async function loadCurrentUser() {
  const user = await api("/users/me");
  state.currentUser = user;
  state.displayName = user.display_name || user.username || t("localReader");
  if (!user.preferences?.language && telegramLanguage() === "ru") {
    setLanguage("uk");
    await saveLanguage("ru");
  } else {
    setLanguage(user.preferences?.language);
  }
  languageSelect.disabled = false;
}

async function loadStreak(options = {}) {
  try {
    const previousCompleted = state.streakStatus?.completed_today;
    const streak = await api("/users/me/streak");
    state.streakStatus = streak;
    renderProgress();
    if (options.celebrate && streak.completed_today && !previousCompleted) {
      showStreakCelebration(streak.streak_days);
    }
  } catch (error) {
    state.streakStatus = null;
  }
}

function setupTelegram() {
  syncViewportHeight();
  syncSafeArea();
  applyTelegramTheme();
  window.matchMedia("(prefers-color-scheme: light)").addEventListener("change", applyTelegramTheme);

  if (!tg) return;

  tg.ready();
  tg.expand();
  requestTelegramFullscreen();
  tg.disableVerticalSwipes?.();
  tg.setHeaderColor?.(tg.themeParams?.bg_color || "#0f1413");
  tg.setBackgroundColor?.(tg.themeParams?.bg_color || "#0f1413");
  tg.onEvent?.("themeChanged", applyTelegramTheme);
  tg.onEvent?.("viewportChanged", syncViewportHeight);
  tg.onEvent?.("fullscreenChanged", syncFullscreenState);
  tg.onEvent?.("fullscreenFailed", syncFullscreenState);
  tg.onEvent?.("safeAreaChanged", syncSafeArea);
  tg.onEvent?.("contentSafeAreaChanged", syncSafeArea);

  const user = tg.initDataUnsafe?.user;
  if (user) {
    const name = [user.first_name, user.last_name].filter(Boolean).join(" ") || user.username || `ID ${user.id}`;
    state.displayName = name;
    if (els.telegramUserInfo) els.telegramUserInfo.textContent = name;
  }
}

function requestTelegramFullscreen() {
  if (!tg?.requestFullscreen) {
    document.body.classList.add("telegram-expanded");
    return;
  }

  try {
    tg.requestFullscreen();
    document.body.classList.add("telegram-fullscreen-requested");
  } catch (error) {
    document.body.classList.add("telegram-expanded");
  }
  syncFullscreenState();
}

function syncFullscreenState() {
  const isFullscreen = Boolean(tg?.isFullscreen);
  document.body.classList.toggle("telegram-fullscreen", isFullscreen);
  document.body.classList.toggle("telegram-expanded", !isFullscreen);
  document.documentElement.style.setProperty("--tg-chrome-top", isFullscreen ? "58px" : "0px");
  syncViewportHeight();
  syncSafeArea();
}

function syncViewportHeight() {
  const height = tg?.viewportStableHeight || tg?.viewportHeight || window.innerHeight;
  document.documentElement.style.setProperty("--app-height", `${height}px`);
  scheduleReaderRepagination();
}

function syncSafeArea() {
  const content = tg?.contentSafeAreaInset || {};
  const safe = tg?.safeAreaInset || {};
  const top = Math.max(content.top || 0, safe.top || 0);
  const bottom = Math.max(content.bottom || 0, safe.bottom || 0);
  const left = Math.max(content.left || 0, safe.left || 0);
  const right = Math.max(content.right || 0, safe.right || 0);

  document.documentElement.style.setProperty("--safe-top", `${top}px`);
  document.documentElement.style.setProperty("--safe-bottom", `${bottom}px`);
  document.documentElement.style.setProperty("--safe-left", `${left}px`);
  document.documentElement.style.setProperty("--safe-right", `${right}px`);
  scheduleReaderRepagination();
}

function applyTelegramTheme() {
  const systemTheme = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  document.documentElement.dataset.theme = tg?.colorScheme || systemTheme;
  const params = tg?.themeParams || {};
  const map = {
    bg_color: "--bg",
    secondary_bg_color: "--surface",
    section_bg_color: "--paper",
    text_color: "--text",
    hint_color: "--muted",
  };
  for (const [telegramKey, cssVar] of Object.entries(map)) {
    if (params[telegramKey]) {
      document.documentElement.style.setProperty(cssVar, params[telegramKey]);
    }
  }
}

function navigate(screen) {
  if (screen !== "reader" && document.body.classList.contains("focus-mode")) {
    setFocusMode(false);
  }
  state.screen = screen;
  if (screen === "home") renderHome();
  if (screen === "library") renderLibrary();
  if (screen === "progress") {
    renderProgress();
    loadStreak();
  }
  if (screen === "settings") renderSettings();
  els.topEyebrow.hidden = screen !== "home";
  const meta = SCREEN_META[screen];
  els.screenTitle.textContent = state.screen === "home" && state.displayName
    ? t("greeting", { name: state.displayName.split(" ")[0] })
    : t(meta.titleKey);
  els.topEyebrow.textContent = t(meta.eyebrow);

  els.screens.forEach((item) => {
    item.classList.toggle("active", item.dataset.screen === screen);
    if (item.dataset.screen === screen) item.scrollTop = 0;
  });
  els.navItems.forEach((item) => {
    item.classList.toggle("active", item.dataset.screenTarget === screen);
  });
  syncHeaderState();
}

async function loadBooks() {
  state.books = await api("/books");
  if (state.books.length && !state.activeBook) {
    await openBook(state.books[0].id, { switchToReader: false });
  }
  renderAll();
}

async function openBook(bookId, options = { switchToReader: true }) {
  const book = state.books.find((item) => item.id === bookId) || null;
  if (!book) return;

  state.activeBook = book;
  state.activeBookDetail = await api(`/books/${bookId}`);
  state.searchResults = [];
  resetReaderPages();
  if (els.readerSearchInput) els.readerSearchInput.value = "";
  state.currentChunkIndex = state.activeBookDetail.current_chunk_index || 0;
  state.totalChunks = state.activeBookDetail.total_chunks || book.total_chunks || 0;
  state.welcomeBonusPayload = null;
  state.welcomeBonus = t("welcomeLoading");
  state.welcomeBonusLoading = true;
  loadWelcomeBonus(bookId).catch((error) => {
    console.warn("Welcome Bonus failed", error);
  });
  await readChunk(bookId, state.currentChunkIndex, { trackActivity: Boolean(options.switchToReader) });
  state.books = [book, ...state.books.filter((entry) => entry.id !== bookId)];
  renderAll();

  if (options.switchToReader) {
    navigate("reader");
    if (options.openClassic !== false) {
      openClassicReadMode();
    }
  }
}

let bonusRequest = 0;

async function loadWelcomeBonus(bookId) {
  const request = ++bonusRequest;
  state.welcomeBonusLoading = true;
  state.welcomeBonus = t("welcomeLoading");
  renderWelcome();
  try {
    const bonus = await api(`/books/${bookId}/welcome-bonus?type=${state.welcomeBonusType}`);
    if (request !== bonusRequest) return;
    state.welcomeBonusPayload = normalizeWelcomePayload(bonus);
    const payload = state.welcomeBonusPayload;
    state.welcomeBonus = payload.recap || payload.main_idea || bonus.text || t("welcomeBonusLabel");
  } catch (error) {
    if (request !== bonusRequest) return;
    state.welcomeBonusPayload = null;
    state.welcomeBonus = t("welcomeLoadError");
  } finally {
    if (request === bonusRequest) {
      state.welcomeBonusLoading = false;
      renderWelcome();
    }
  }
}

async function readChunk(bookId, chunkIndex = state.currentChunkIndex, options = {}) {
  const safeIndex = Math.max(0, Math.min(chunkIndex, Math.max(0, state.totalChunks - 1)));
  const cacheKey = cacheKeyFor(bookId, safeIndex);
  const cached = options.trackActivity ? null : state.chunkCache.get(cacheKey);
  const activityParam = options.trackActivity ? "&track_activity=true" : "";
  const data = cached || (await api(`/books/${bookId}/read?chunk_index=${safeIndex}${activityParam}`));

  state.chunkCache.set(cacheKey, data);
  state.activeBook = data.book;
  state.currentChunk = data.chunk;
  state.currentChunkIndex = data.current_chunk_index;
  state.totalChunks = data.total_chunks;
  if (data.streak) handleStreakStatus(data.streak);

  if (!shouldUseVisualReaderPages()) {
    resetReaderPages();
  }
  renderReader();
  preloadAdjacentChunks(bookId, state.currentChunkIndex);
}

function resetReaderPages() {
  state.readerPages = [];
  state.readerLoadedChunks = [];
  state.readerPageCursor = 0;
  state.readerBufferedFromChunkIndex = null;
  state.readerBufferedUntilChunkIndex = -1;
  state.readerPrefetchPromise = null;
  state.readerLayoutVersion += 1;
}

function preloadAdjacentChunks(bookId, currentIndex) {
  [currentIndex - 1, currentIndex + 1].forEach((index) => {
    if (index < 0 || index >= state.totalChunks) return;
    const key = cacheKeyFor(bookId, index);
    if (state.chunkCache.has(key)) return;
    api(`/books/${bookId}/read?chunk_index=${index}`)
      .then((data) => state.chunkCache.set(key, data))
      .catch(() => {});
  });
}

function cacheKeyFor(bookId, index) {
  return `${bookId}:${index}`;
}

async function uploadBook() {
  if (state.isUploading) return;
  const file = els.bookFile.files?.[0];
  if (!file) {
    showNotice(t("uploadNoFile"));
    return;
  }

  const form = new FormData();
  form.append("file", file);
  if (els.bookTitle.value.trim()) {
    form.append("title", els.bookTitle.value.trim());
  }

  try {
    setUploadProgress(0, true);
    state.isUploading = true;
    els.uploadBook.disabled = true;
    const book = await uploadBookWithProgress(form);
    setUploadProgress(100, true);
    els.bookFile.value = "";
    els.bookTitle.value = "";
    showUploadedBook(book);
    els.librarySearch.value = "";
    toggleImport(false);
    state.chunkCache.clear();
    await loadBooks();
    await openBook(book.id, { switchToReader: true });
    addActivity("addedBook", { title: formatBookTitle(book.title) });
  } finally {
    state.isUploading = false;
    els.uploadBook.disabled = false;
    window.setTimeout(() => setUploadProgress(0, false), 700);
  }
}

function uploadBookWithProgress(form) {
  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();
    request.open("POST", "/books/upload");
    for (const [key, value] of Object.entries(authHeaders())) {
      request.setRequestHeader(key, value);
    }

    request.upload.addEventListener("progress", (event) => {
      if (!event.lengthComputable) {
        setUploadProgress(12, true);
        return;
      }
      const percent = Math.min(96, Math.round((event.loaded / event.total) * 100));
      setUploadProgress(percent, true);
    });

    request.addEventListener("load", () => {
      if (request.status >= 200 && request.status < 300) {
        try {
          resolve(JSON.parse(request.responseText));
        } catch (error) {
          reject(new Error(t("invalidUploadResponse")));
        }
        return;
      }
      reject(new Error(t("requestFailed", { status: request.status })));
    });
    request.addEventListener("error", () => reject(new Error(t("uploadFailed"))));
    request.addEventListener("abort", () => reject(new Error(t("uploadAborted"))));
    request.send(form);
  });
}

function setUploadProgress(percent, visible) {
  state.uploadProgress = Math.max(0, Math.min(100, percent));
  els.uploadProgress.classList.toggle("hidden", !visible);
  els.uploadProgressFill.style.width = `${state.uploadProgress}%`;
  els.uploadProgressValue.textContent = `${state.uploadProgress}%`;
}

function loadReaderSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem("adhdReader.readerSettings") || "{}");
    state.readerSettings.fontStep = Number.isFinite(saved.fontStep) ? saved.fontStep : 0;
    state.readerSettings.theme = ["dark", "black", "sepia"].includes(saved.theme) ? saved.theme : "dark";
    state.readerSettings.mode = "page";
    state.readerSettings.showZones = Boolean(saved.showZones);
  } catch (error) {
    state.readerSettings = { fontStep: 0, theme: "dark", mode: "page", showZones: false };
  }
  applyReaderSettings();
}

function saveReaderSettings() {
  localStorage.setItem("adhdReader.readerSettings", JSON.stringify(state.readerSettings));
}

function applyReaderSettings() {
  const fontStep = Math.max(-2, Math.min(3, state.readerSettings.fontStep));
  state.readerSettings.fontStep = fontStep;
  state.readerSettings.mode = "page";
  document.documentElement.style.setProperty("--reader-font-adjust", `${fontStep}px`);
  document.body.classList.toggle("reader-theme-black", state.readerSettings.theme === "black");
  document.body.classList.toggle("reader-theme-sepia", state.readerSettings.theme === "sepia");
  document.body.classList.toggle("reader-theme-dark", state.readerSettings.theme === "dark");
  document.body.classList.toggle("reader-page-mode", state.readerSettings.mode === "page");
  document.body.classList.toggle("reader-chunk-mode", state.readerSettings.mode === "chunk");
  document.body.classList.toggle("reader-zones-visible", state.readerSettings.showZones);
  const themeKey = {
    dark: "readerThemeDark",
    black: "readerThemeBlack",
    sepia: "readerThemeSepia",
  }[state.readerSettings.theme];
  els.readerThemeToggle.textContent = t(themeKey);
  els.readerModeToggle.textContent = t(state.readerSettings.mode === "page" ? "readerModePage" : "readerModeChunk");
  els.readerZonesToggle.textContent = t(state.readerSettings.showZones ? "readerZonesOff" : "readerZones");
}

function changeReaderFont(delta) {
  state.readerSettings.fontStep = Math.max(-2, Math.min(3, state.readerSettings.fontStep + delta));
  applyReaderSettings();
  saveReaderSettings();
  resetReaderPages();
  updateImmersiveReaderText({ forceRebuild: true }).catch((error) => showNotice(error.message));
  revealReaderOverlay();
}

function cycleReaderTheme() {
  const themes = ["dark", "black", "sepia"];
  const index = themes.indexOf(state.readerSettings.theme);
  state.readerSettings.theme = themes[(index + 1) % themes.length];
  applyReaderSettings();
  saveReaderSettings();
  resetReaderPages();
  updateImmersiveReaderText({ forceRebuild: true }).catch((error) => showNotice(error.message));
  revealReaderOverlay();
}

async function toggleReaderMode() {
  state.readerSettings.mode = "page";
  applyReaderSettings();
  saveReaderSettings();
  resetReaderPages();
  if (state.activeBook) {
    await updateImmersiveReaderText();
    renderReaderProgressMini(state.totalChunks ? ((state.currentChunkIndex + 1) / state.totalChunks) * 100 : 0);
  }
  revealReaderOverlay();
}

function openClassicReadMode() {
  if (!state.activeBook) {
    showNotice(t("chooseBookNotice"));
    return;
  }
  state.readerSettings.mode = "page";
  applyReaderSettings();
  saveReaderSettings();
  setFocusMode(true);
}

function toggleReaderZones() {
  state.readerSettings.showZones = !state.readerSettings.showZones;
  applyReaderSettings();
  saveReaderSettings();
  revealReaderOverlay();
}

async function moveReaderPage(delta) {
  await ensureReaderPages();
  if (!state.readerPages.length) return;

  const nextCursor = state.readerPageCursor + delta;
  if (nextCursor < 0) {
    const firstLoadedChunk = state.readerBufferedFromChunkIndex ?? state.readerPages[0].startChunkIndex;
    const previousChunk = Math.max(0, firstLoadedChunk - state.readerRangeSize);
    if (previousChunk === firstLoadedChunk) return;
    const firstVisibleChunk = state.readerPages[0].startChunkIndex;
    await loadReaderPageRange(previousChunk);
    const oldFirstCursor = state.readerPages.findIndex((page) => page.startChunkIndex >= firstVisibleChunk);
    showReaderPage(Math.max(0, oldFirstCursor - 1));
    return;
  }

  if (nextCursor >= state.readerPages.length) {
    await prefetchReaderPages();
    if (nextCursor >= state.readerPages.length) return;
  }

  showReaderPage(nextCursor);
  if (state.readerPages.length - state.readerPageCursor <= state.readerPrefetchThreshold) {
    prefetchReaderPages().catch(() => {});
  }
}

async function ensureReaderPages() {
  if (state.readerSettings.mode !== "page" || !state.activeBook) return;
  await waitForReaderLayout();
  if (state.readerPages.length) {
    showReaderPage(state.readerPageCursor);
    return;
  }

  const startIndex = Math.max(0, state.currentChunkIndex);
  await loadReaderPageRange(startIndex);
  showReaderPage(state.readerPageCursor);
  prefetchReaderPages().catch(() => {});
}

async function prefetchReaderPages() {
  if (!state.activeBook || state.readerPrefetchPromise) {
    return state.readerPrefetchPromise;
  }
  if (state.readerBufferedFromChunkIndex === null || state.readerBufferedUntilChunkIndex < 0) return null;
  if (state.readerBufferedUntilChunkIndex >= state.totalChunks - 1) return null;
  const nextStart = Math.max(0, state.readerBufferedUntilChunkIndex + 1);
  state.readerPrefetchPromise = loadReaderPageRange(nextStart, { appendOnly: true }).finally(() => {
    state.readerPrefetchPromise = null;
  });
  return state.readerPrefetchPromise;
}

async function loadReaderPageRange(startChunkIndex, options = {}) {
  const anchor = getCurrentReaderPageAnchor();
  const layoutVersion = state.readerLayoutVersion;
  const data = await api(
    `/books/${state.activeBook.id}/read-range?start_chunk_index=${startChunkIndex}&limit=${state.readerRangeSize}`,
  );
  if (layoutVersion !== state.readerLayoutVersion) return;
  const chunks = data.chunks || [];
  if (!chunks.length) return;
  chunks.forEach((chunk) => {
    state.chunkCache.set(cacheKeyFor(state.activeBook.id, chunk.chunk_index), {
      book: data.book,
      chunk,
      current_chunk_index: chunk.chunk_index,
      total_chunks: data.total_chunks,
      has_previous: chunk.chunk_index > 0,
      has_next: chunk.chunk_index < data.total_chunks - 1,
    });
  });
  mergeReaderLoadedChunks(chunks);
  if (options.appendOnly && state.readerPages.length) {
    state.readerPages.push(...paginateReaderChunks(chunks));
    state.readerPageCursor = findReaderPageCursor(anchor);
  } else {
    rebuildReaderPages(anchor);
  }
  state.readerBufferedFromChunkIndex =
    state.readerBufferedFromChunkIndex === null
      ? data.start_chunk_index
      : Math.min(state.readerBufferedFromChunkIndex, data.start_chunk_index);
  state.readerBufferedUntilChunkIndex = Math.max(state.readerBufferedUntilChunkIndex, data.end_chunk_index);
}

function mergeReaderLoadedChunks(chunks) {
  const byIndex = new Map(state.readerLoadedChunks.map((chunk) => [chunk.chunk_index, chunk]));
  chunks.forEach((chunk) => byIndex.set(chunk.chunk_index, chunk));
  state.readerLoadedChunks = Array.from(byIndex.values()).sort((a, b) => a.chunk_index - b.chunk_index);
}

function rebuildReaderPages(anchor = getCurrentReaderPageAnchor()) {
  state.readerPages = paginateReaderChunks(state.readerLoadedChunks);
  state.readerPageCursor = findReaderPageCursor(anchor);
}

function paginateReaderChunks(chunks) {
  const metrics = getReaderVisualMetrics();
  const pages = [];
  const current = createEmptyReaderPage();

  chunks.forEach((chunk) => {
    getChunkParagraphs(chunk).forEach((block) => {
      appendParagraphToReaderPages(block, chunk.chunk_index, current, pages, metrics);
    });
  });

  commitReaderPage(current, pages);
  return pages;
}

function getChunkParagraphs(chunk) {
  const text = (chunk.text || "").replace(/\r\n?/g, "\n").trim();
  if (!text) return [];
  return text
    .split(/\n\s*\n/g)
    .flatMap((paragraph) => splitReaderStructuralBlocks(paragraph))
    .map((paragraph) => ({ text: paragraph, continuation: false, chapter: isReaderChapterHeading(paragraph) }));
}

function normalizeReaderParagraph(text) {
  return String(text || "")
    .replace(/([^\W\d_])-\s*\n\s*([^\W\d_])/gu, "$1$2")
    .replace(/[ \t]*\n[ \t]*/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function splitReaderStructuralBlocks(paragraph) {
  const blocks = [];
  const buffer = [];
  String(paragraph || "")
    .split(/\n+/g)
    .forEach((line) => {
      const clean = normalizeReaderParagraph(line);
      if (!clean) return;
      if (isReaderChapterHeading(clean)) {
        flushReaderLineBuffer(blocks, buffer);
        blocks.push(clean);
      } else {
        buffer.push(clean);
      }
    });
  flushReaderLineBuffer(blocks, buffer);
  return blocks;
}

function flushReaderLineBuffer(blocks, buffer) {
  if (!buffer.length) return;
  const value = normalizeReaderParagraph(buffer.join(" "));
  if (value) blocks.push(value);
  buffer.length = 0;
}

function createEmptyReaderPage() {
  return {
    blocks: [],
    startChunkIndex: null,
    endChunkIndex: null,
  };
}

function appendParagraphToReaderPages(block, chunkIndex, current, pages, metrics) {
  if (!block?.text) return;
  if (block.chapter && current.blocks.length) {
    commitReaderPage(current, pages);
  }

  const candidate = [...current.blocks, block];
  if (readerTextFits(candidate, metrics)) {
    addBlockToReaderPage(current, block, chunkIndex);
    return;
  }

  if (current.blocks.length) {
    if (isReaderHeadingOnlyPage(current)) {
      appendLongParagraphByWords(block.text, chunkIndex, current, pages, metrics);
      return;
    }
    commitReaderPage(current, pages);
  }

  if (readerTextFits([block], metrics)) {
    addBlockToReaderPage(current, block, chunkIndex);
    return;
  }

  appendLongParagraphByWords(block.text, chunkIndex, current, pages, metrics);
}

function appendLongParagraphByWords(paragraph, chunkIndex, current, pages, metrics) {
  let words = paragraph.split(/\s+/u).filter(Boolean);
  let isContinuation = false;
  while (words.length) {
    const count = findFittingWordCount(words, current.blocks, isContinuation, metrics);
    if (count === 0) {
      if (current.blocks.length) {
        commitReaderPage(current, pages);
        continue;
      }
      addBlockToReaderPage(current, { text: words.shift(), continuation: isContinuation }, chunkIndex);
      commitReaderPage(current, pages);
      isContinuation = true;
      continue;
    }

    addBlockToReaderPage(current, { text: words.slice(0, count).join(" "), continuation: isContinuation }, chunkIndex);
    words = words.slice(count);
    if (words.length) {
      commitReaderPage(current, pages);
      isContinuation = true;
    }
  }
}

function isReaderChapterHeading(text) {
  const value = normalizeReaderParagraph(text);
  if (!value) return false;
  const words = value.split(/\s+/u);
  if (words.length > 14 || value.length > 110) return false;
  if (
    /^(?:глава|розділ|раздел|част[ьи]?|частина|книга|chapter|part|book)(?:\s|$|[.:№-])/iu.test(value) ||
    /^(?:пролог|епілог|эпилог|вступ|передмова|предисловие|послесловие)(?:\s|$|[.:№-])/iu.test(value) ||
    /^(?:ch\.?|ч\.)\s*[\divxlcdm]+(?:\s|$|[.)])/iu.test(value)
  ) {
    return true;
  }
  if (words.length <= 2 && /^(?:[ivxlcdm]+|\d{1,4})(?:[.)])?$/iu.test(value)) {
    return true;
  }
  if (words.length <= 8 && !/[.!?…:;,]$/u.test(value)) {
    const letters = Array.from(value.matchAll(/[^\W\d_]/gu), (match) => match[0]);
    const uppercase = letters.filter((letter) => letter.toUpperCase() === letter && letter.toLowerCase() !== letter);
    return Boolean(letters.length && uppercase.length / letters.length >= 0.72);
  }
  return false;
}

function isReaderHeadingOnlyPage(page) {
  return page.blocks.length === 1 && page.blocks[0]?.chapter;
}

function findFittingWordCount(words, currentBlocks, continuation, metrics) {
  let low = 1;
  let high = words.length;
  let best = 0;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const candidate = [...currentBlocks, { text: words.slice(0, mid).join(" "), continuation }];
    if (readerTextFits(candidate, metrics)) {
      best = mid;
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  return best;
}

function addBlockToReaderPage(page, block, chunkIndex) {
  if (page.startChunkIndex === null) page.startChunkIndex = chunkIndex;
  page.endChunkIndex = chunkIndex;
  page.blocks.push(block);
}

function commitReaderPage(page, pages) {
  if (!page.blocks.length) return;
  pages.push({
    blocks: page.blocks.map((block) => ({ ...block })),
    text: blocksToReaderText(page.blocks),
    startChunkIndex: page.startChunkIndex,
    endChunkIndex: page.endChunkIndex,
  });
  page.blocks = [];
  page.startChunkIndex = null;
  page.endChunkIndex = null;
}

function blocksToReaderText(blocks) {
  return blocks.map((block) => block.text).join("\n\n");
}

function getReaderVisualMetrics() {
  if (!els.chunkText || !els.chunkTextValue) {
    return { width: Math.max(260, window.innerWidth - 44), height: Math.max(320, window.innerHeight - 160) };
  }

  const containerStyle = window.getComputedStyle(els.chunkText);
  const textStyle = window.getComputedStyle(els.chunkTextValue);
  const paddingX = parseCssPixels(containerStyle.paddingLeft) + parseCssPixels(containerStyle.paddingRight);
  const paddingY = parseCssPixels(containerStyle.paddingTop) + parseCssPixels(containerStyle.paddingBottom);
  const lineHeight = parseCssPixels(textStyle.lineHeight, parseCssPixels(containerStyle.fontSize, 20) * 1.54);
  const safety = Math.max(30, Math.round(lineHeight * 2.1));
  const contentWidth = Math.max(120, els.chunkText.clientWidth - paddingX);
  const contentHeight = Math.max(80, els.chunkText.clientHeight - paddingY - safety);
  const renderedTextWidth = els.chunkTextValue.getBoundingClientRect().width;
  const width = Math.max(120, Math.min(contentWidth, renderedTextWidth || contentWidth));

  return {
    width,
    height: contentHeight,
  };
}

function parseCssPixels(value, fallback = 0) {
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function readerTextFits(text, metrics) {
  const measure = getReaderMeasure();
  measure.root.style.width = `${metrics.width}px`;
  measure.content.style.width = `${metrics.width}px`;
  renderReaderBlocks(measure.content, Array.isArray(text) ? text : [{ text: text || " ", continuation: false }]);
  return measure.content.scrollHeight <= metrics.height;
}

function getReaderMeasure() {
  if (state.readerMeasure) return state.readerMeasure;

  const root = document.createElement("article");
  root.className = "chunk-text reader-pagination-measure";
  const content = document.createElement("div");
  content.className = "reader-page-content";
  root.append(content);
  document.body.append(root);
  state.readerMeasure = { root, content };
  return state.readerMeasure;
}

function getCurrentReaderPageAnchor() {
  const page = state.readerPages[state.readerPageCursor];
  if (!page) {
    return {
      chunkIndex: state.currentChunkIndex,
      textStart: "",
    };
  }
  return {
    chunkIndex: page.startChunkIndex,
    textStart: page.text.slice(0, 80),
  };
}

function findReaderPageCursor(anchor) {
  if (!state.readerPages.length) return 0;
  if (!anchor) return 0;

  const exact = state.readerPages.findIndex(
    (page) => page.startChunkIndex === anchor.chunkIndex && page.text.startsWith(anchor.textStart),
  );
  if (exact >= 0) return exact;

  const containing = state.readerPages.findIndex(
    (page) => page.startChunkIndex <= anchor.chunkIndex && page.endChunkIndex >= anchor.chunkIndex,
  );
  return containing >= 0 ? containing : 0;
}

function scheduleReaderRepagination(delay = 140) {
  if (state.readerReflowTimer) {
    window.clearTimeout(state.readerReflowTimer);
    state.readerReflowTimer = null;
  }
  if (!shouldUseVisualReaderPages()) return;

  state.readerReflowTimer = window.setTimeout(() => {
    state.readerReflowTimer = null;
    repaginateLoadedReaderPages().catch((error) => showNotice(error.message));
  }, delay);
}

async function repaginateLoadedReaderPages() {
  if (!shouldUseVisualReaderPages()) return;
  if (!state.readerLoadedChunks.length) {
    resetReaderPages();
    await ensureReaderPages();
    return;
  }

  const anchor = getCurrentReaderPageAnchor();
  rebuildReaderPages(anchor);
  showReaderPage(state.readerPageCursor);
}

function shouldUseVisualReaderPages() {
  return document.body.classList.contains("focus-mode") && state.readerSettings.mode === "page" && Boolean(state.activeBook);
}

function waitForReaderLayout() {
  return new Promise((resolve) => {
    window.requestAnimationFrame(() => window.requestAnimationFrame(resolve));
  });
}

function showReaderPage(cursor) {
  const page = state.readerPages[cursor];
  if (!page) return;
  state.readerPageCursor = cursor;
  state.currentChunkIndex = page.startChunkIndex;
  const cachedStart = state.chunkCache.get(cacheKeyFor(state.activeBook.id, page.startChunkIndex));
  if (cachedStart?.chunk) {
    state.currentChunk = cachedStart.chunk;
  }
  renderReaderBlocks(els.chunkTextValue, page.blocks || [{ text: page.text || "", continuation: false }]);
  const progress = state.totalChunks ? ((page.endChunkIndex + 1) / state.totalChunks) * 100 : 0;
  els.progressMeta.textContent = state.totalChunks ? `${page.startChunkIndex + 1} / ${state.totalChunks}` : "0 / 0";
  els.progressFill.style.width = `${Math.max(0, Math.min(100, progress))}%`;
  els.tapPreviousChunk.disabled = cursor <= 0 && (state.readerBufferedFromChunkIndex ?? 0) <= 0;
  els.tapNextChunk.disabled = cursor >= state.readerPages.length - 1 && state.readerBufferedUntilChunkIndex >= state.totalChunks - 1;
  renderReaderProgressMini(progress);
  preloadAdjacentChunks(state.activeBook.id, page.endChunkIndex);
}

function renderReaderBlocks(container, blocks) {
  container.replaceChildren();
  blocks.forEach((block) => {
    if (!block?.text) return;
    const paragraph = document.createElement("p");
    paragraph.className = "reader-paragraph";
    paragraph.lang = detectReaderTextLanguage(block.text);
    paragraph.classList.toggle("continuation", Boolean(block.continuation));
    paragraph.classList.toggle("chapter", Boolean(block.chapter));
    renderReaderInlineText(paragraph, block.text);
    container.append(paragraph);
  });
}

function detectReaderTextLanguage(text) {
  const value = String(text || "");
  if (/[іїєґІЇЄҐ]/u.test(value)) return "uk";
  if (/[а-яёА-ЯЁ]/u.test(value)) return "ru";
  return document.documentElement.lang || "uk";
}

function renderReaderInlineText(container, text) {
  const value = String(text || "");
  const footnotePattern = /\[(\d{1,4})\]/gu;
  let cursor = 0;
  for (const match of value.matchAll(footnotePattern)) {
    if (match.index > cursor) {
      container.append(document.createTextNode(value.slice(cursor, match.index)));
    }
    const button = document.createElement("button");
    button.type = "button";
    button.className = "footnote-link";
    button.textContent = match[0];
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      showBookNote(match[1]).catch((error) => showNotice(error.message));
    });
    container.append(button);
    cursor = match.index + match[0].length;
  }
  if (cursor < value.length) {
    container.append(document.createTextNode(value.slice(cursor)));
  }
}

async function showBookNote(marker) {
  if (!state.activeBook) return;
  const note = await api(`/books/${state.activeBook.id}/notes/${encodeURIComponent(marker)}`);
  showNotice(`${t("note")} [${note.marker}]\n\n${note.text}`);
}

function renderPlainReaderText(text) {
  const blocks = String(text || t("readerEmpty"))
    .replace(/\r\n?/g, "\n")
    .split(/\n\s*\n/g)
    .flatMap((paragraph) => splitReaderStructuralBlocks(paragraph))
    .map((paragraph) => ({ text: paragraph, continuation: false, chapter: isReaderChapterHeading(paragraph) }));
  renderReaderBlocks(els.chunkTextValue, blocks.length ? blocks : [{ text: t("readerEmpty"), continuation: false }]);
}

async function moveChunk(delta) {
  if (!state.activeBook) {
    navigate("library");
    return;
  }
  if (document.body.classList.contains("focus-mode") && state.readerSettings.mode === "page") {
    await moveReaderPage(delta);
    return;
  }
  const nextIndex = Math.max(0, Math.min(state.totalChunks - 1, state.currentChunkIndex + delta));
  if (nextIndex === state.currentChunkIndex) return;
  await readChunk(state.activeBook.id, nextIndex, { trackActivity: true });
}

async function saveProgress() {
  if (!state.activeBook) {
    showNotice(t("chooseBookNotice"));
    return;
  }

  await api(`/books/${state.activeBook.id}/progress`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      current_chunk_index: state.currentChunkIndex,
      chunks_read: 0,
      words_read: 0,
    }),
  });

  addActivity("savedPlace", { title: formatBookTitle(state.activeBook.title), chunk: state.currentChunkIndex + 1 });
  renderProgress();

  if (isBookFinished()) {
    showNotice(t("finishedBook"));
  } else {
    showNotice(t("savedNotice"));
  }
  setFocusMode(false);
  navigate("home");
}

async function startSession(minutes = 3) {
  if (!state.activeBook) {
    navigate("library");
    showNotice(t("chooseBookNotice"));
    return;
  }

  const session = await api("/sessions/start", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      book_id: state.activeBook.id,
      planned_minutes: minutes,
      start_chunk_index: state.currentChunkIndex,
    }),
  });
  state.activeSessionId = session.id;
  await loadStreak({ celebrate: true });
  addActivity("sessionStarted", { minutes });
  navigate("reader");
  openClassicReadMode();
  renderProgress();
  showNotice(t("sessionNotice", { minutes }));
}

function handleStreakStatus(streak) {
  const previousCompleted = state.streakStatus?.completed_today;
  state.streakStatus = streak;
  renderProgress();
  if (streak.just_completed_today && !previousCompleted) {
    showStreakCelebration(streak.streak_days);
  }
}

function showStreakCelebration(days) {
  if (!els.streakToast) return;
  els.streakToastText.textContent = `${t("streakDone")} · ${t("streakDays", { count: days })}`;
  els.streakToast.classList.remove("hidden");
  els.streakToast.classList.remove("play");
  void els.streakToast.offsetWidth;
  els.streakToast.classList.add("play");
  window.setTimeout(() => els.streakToast.classList.add("hidden"), 2600);
}

function setLoadingVisible(visible) {
  if (!els.appLoading) return;
  els.appLoading.classList.toggle("is-hidden", !visible);
  if (!visible) {
    window.setTimeout(() => els.appLoading.classList.add("hidden"), 360);
  } else {
    els.appLoading.classList.remove("hidden");
  }
}

async function changeDepth(bonusType) {
  if (!state.activeBook) return;
  if (bonusType === state.welcomeBonusType && (state.welcomeBonusLoading || state.welcomeBonusPayload)) return;
  state.welcomeBonusType = bonusType;
  await loadWelcomeBonus(state.activeBook.id);
}

function renderAll() {
  renderHome();
  renderLibrary();
  renderReader();
  renderProgress();
  renderSettings();
}

function renderHome() {
  const book = state.activeBook;
  els.continueTitle.textContent = book ? formatBookTitle(book.title) : t("noBookTitle");
  els.continueMeta.textContent = book
    ? t("continueMeta", { current: state.currentChunkIndex + 1, total: state.totalChunks || book.total_chunks })
    : t("noBookMeta");
  document.querySelector("#currentCover").replaceChildren(...(book ? [makeCover(book)] : []));
  document.querySelector("#currentAuthor").textContent = book?.author || "";
  document.querySelector("#currentProgress").style.width = Math.min(100, 100 * (state.currentChunkIndex + 1) / Math.max(1, state.totalChunks)) + "%";
  document.querySelector(".continue-card").classList.toggle("empty", !book);
  document.querySelector("#firstBook").classList.toggle("hidden", Boolean(book));
  els.continueReading.disabled = !book;
  els.quickSession.disabled = !book;

  renderWelcome();
  const others = state.books.filter((entry) => entry.id !== book?.id).slice(0, 8);
  els.recentBooks.closest(".shelf").hidden = !others.length;
  renderBookCollection(els.recentBooks, others, true);
}

function renderWelcome() {
  for (const card of [els.welcomePreviewCard, els.toggleWelcomeBonus]) {
    card.classList.toggle("hidden", !state.welcomeBonus);
    card.setAttribute("aria-busy", String(state.welcomeBonusLoading));
  }
  els.welcomePreview.textContent = state.welcomeBonus;
  els.readerPreview.textContent = state.welcomeBonus;
  if (els.welcomeBonus.open) renderRecapSheet();
}

function openRecap() {
  if (!state.activeBook || !state.welcomeBonus) return;
  els.welcomeBonus.showModal();
  renderRecapSheet();
}

function recapNode(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  if (text) node.textContent = text;
  return node;
}

function characterList(characters) {
  const section = recapNode("section", "recap-people");
  const header = recapNode("div", "recap-group");
  const toggle = recapNode("button", "recap-expand");
  const names = characters.filter(Boolean);
  header.append(recapNode("h3", "", `${t("bonusCharacters")} · ${names.length}`), toggle);
  section.append(header);

  const rows = names.map((entry) => {
    const name = typeof entry === "string" ? entry : entry.name || t("unknownCharacter");
    const words = String(name).match(/[\p{L}\p{N}]+/gu) || [];
    const initials = words.filter((word) => !/^(и|і|та)$/iu.test(word))
      .slice(0, 2).map((word) => word[0]).join("");
    const badge = recapNode("span", "monogram", initials?.toUpperCase() || "·");
    badge.setAttribute("aria-hidden", "true");
    const info = [...new Set([entry.description, entry.current_context || entry.context].filter(Boolean))];
    const row = recapNode(info.length ? "details" : "div", "recap-person");
    const summary = recapNode(info.length ? "summary" : "div", "person-name");
    const copy = recapNode("span", "person-copy");
    copy.append(recapNode("strong", "", name));
    if (info.length) copy.append(recapNode("span", "person-blurb", info[0]));
    summary.append(badge, copy);
    row.append(summary);
    for (const text of info) row.append(recapNode("p", "", text));
    section.append(row);
    return row;
  }).filter((row) => row.tagName === "DETAILS");

  function updateToggle() {
    toggle.textContent = t(rows.every((row) => row.open) ? "collapseAll" : "expandAll");
  }
  toggle.hidden = rows.length < 2;
  toggle.addEventListener("click", () => {
    const expand = rows.some((row) => !row.open);
    for (const row of rows) row.open = expand;
  });
  for (const row of rows) row.addEventListener("toggle", updateToggle);
  updateToggle();
  return section;
}

function renderRecapSheet() {
  const payload = state.welcomeBonusPayload;
  const body = els.welcomeBonusText;
  const loading = state.welcomeBonusLoading;
  els.recapBook.textContent = formatBookTitle(state.activeBook.title);
  for (const button of els.depthButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.bonusType === state.welcomeBonusType));
  }
  els.welcomeBonus.scrollTop = 0;
  els.recapScroll.scrollTop = 0;
  els.welcomeBonusLoader.classList.toggle("hidden", !loading);
  body.replaceChildren();
  if (loading) return;

  // Model-generated titles may use a different language, including in cached responses.
  const titles = {
    quick: "welcomeBonusLabel",
    fiction: "storyTitle",
    nonfiction: "ideasTitle",
    characters: "peopleTitle",
  };
  const title = payload?.type === "fallback" || !payload ? "welcomeBonusLabel" : titles[state.welcomeBonusType];
  body.append(recapNode("h2", "recap-title", t(title)));
  if (state.welcomeBonus) body.append(recapNode("p", "recap-lead", state.welcomeBonus));
  if (!payload) {
    const retry = recapNode("button", "secondary-button", t("retry"));
    retry.addEventListener("click", () => loadWelcomeBonus(state.activeBook.id));
    body.append(retry);
    return;
  }
  for (const [items, label] of [[payload.key_points, "keyPoints"], [payload.events, "events"]]) {
    if (!Array.isArray(items) || !items.length) continue;
    const list = recapNode("ul", "recap-list");
    for (const item of items) list.append(recapNode("li", "", item));
    body.append(recapNode("h3", "recap-group", t(label)), list);
  }
  if (Array.isArray(payload.characters) && payload.characters.length) {
    body.append(characterList(payload.characters));
  }
  if (payload.previous_text_preview) body.append(recapNode("blockquote", "recap-excerpt", payload.previous_text_preview));
  if (payload.continue_hint) body.append(recapNode("p", "recap-hint", payload.continue_hint));
}

function normalizeWelcomePayload(bonus) {
  if (!bonus) return {};
  if (bonus.payload && Object.keys(bonus.payload).length) return bonus.payload;
  if (typeof bonus.text === "string") {
    const parsed = parseJsonLikeText(bonus.text);
    if (parsed) return parsed;
  }
  return {
    type: bonus.bonus_type || "quick",
    title: t("welcomeBonusLabel"),
    recap: bonus.text || "",
    continue_hint: "",
  };
}

function parseJsonLikeText(text) {
  const trimmed = text.trim();
  if (!trimmed) return null;
  const candidates = [trimmed];
  const start = trimmed.indexOf("{");
  const end = trimmed.lastIndexOf("}");
  if (start !== -1 && end > start) candidates.push(trimmed.slice(start, end + 1));
  for (const candidate of candidates) {
    try {
      const parsed = JSON.parse(candidate);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) return parsed;
    } catch (error) {
      // Keep trying the extracted JSON candidate.
    }
  }
  return null;
}

function renderLibrary() {
  const query = els.librarySearch.value.trim().toLowerCase();
  const books = state.books.filter((book) => `${book.title} ${book.author || ""}`.toLowerCase().includes(query));
  els.bookCount.textContent = String(books.length);
  renderBookCollection(els.booksList, books, false);
}

function toggleImport(open) {
  els.importPanel.classList.toggle("hidden", !open);
  els.addToggle.setAttribute("aria-expanded", String(open));
  els.addToggle.textContent = open ? "×" : "+";
}

function makeCover(book) {
  const cover = document.createElement("span");
  cover.className = "book-cover";
  if (isRenderableCoverUrl(book.cover_image_data_url)) {
    const image = document.createElement("img");
    image.alt = "";
    image.addEventListener("error", () => {
      image.remove();
      cover.textContent = getBookCoverFallback(book);
    });
    try {
      image.src = book.cover_image_data_url;
    } catch (error) {
      cover.textContent = getBookCoverFallback(book);
    }
    cover.append(image);
  } else {
    cover.textContent = getBookCoverFallback(book);
  }
  cover.dataset.tone = book.id % 5;
  cover.setAttribute("aria-hidden", "true");
  return cover;
}

function renderBookCollection(container, books, compact) {
  container.innerHTML = "";
  if (!books.length) {
    const empty = document.createElement("div");
    empty.className = "activity-item";
    empty.textContent = t(state.books.length ? "noMatches" : "emptyLibrary");
    container.append(empty);
    return;
  }

  books.forEach((book) => {
    const item = document.createElement(compact ? "button" : "article");
    item.className = `book-card ${state.activeBook?.id === book.id ? "active" : ""}`;
    const cover = makeCover(book);
    const copy = document.createElement("span");
    copy.className = "book-copy";
    const title = document.createElement("span");
    title.className = "book-title";
    title.textContent = formatBookTitle(book.title);
    const subtitle = document.createElement("span");
    subtitle.className = "book-subtitle";
    subtitle.textContent = book.author || t("authorUnknown");
    copy.append(title, subtitle);
    if (compact) {
      item.append(cover, copy);
      item.addEventListener("click", () => openBook(book.id, { switchToReader: true }).catch((error) => showNotice(error.message)));
    } else {
      const openButton = document.createElement("button");
      openButton.className = "book-card-main";
      openButton.type = "button";
      const current = book.id === state.activeBook?.id;
      const meta = current
        ? t("continueMeta", { current: state.currentChunkIndex + 1, total: state.totalChunks })
        : t("bookLength", { count: book.total_chunks });
      copy.append(recapNode("span", "book-detail", meta));
      openButton.append(cover, copy);
      openButton.addEventListener("click", () => openBook(book.id, { switchToReader: true }).catch((error) => showNotice(error.message)));
      const editButton = document.createElement("button");
      editButton.className = "book-edit-button";
      editButton.type = "button";
      editButton.innerHTML = '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="m15 5 4 4M4 20l4-1L20 7a2.83 2.83 0 0 0-4-4L4 15Z"/></svg>';
      editButton.title = t("editBook");
      editButton.setAttribute("aria-label", t("editBook"));
      editButton.addEventListener("click", () => openEditBook(book));
      item.append(openButton, editButton);
    }
    container.append(item);
  });
}

function openEditBook(book) {
  state.editBook = book;
  els.editBookHeading.textContent = formatBookTitle(book.title);
  els.editTitle.value = book.title || "";
  els.editAuthor.value = book.author || "";
  els.editCover.value = "";
  els.editRemoveCover.checked = false;
  if (typeof els.editBookDialog.showModal === "function") {
    els.editBookDialog.showModal();
  } else {
    els.editBookDialog.setAttribute("open", "");
  }
}

function closeEditBook() {
  state.editBook = null;
  if (typeof els.editBookDialog.close === "function") {
    els.editBookDialog.close();
  } else {
    els.editBookDialog.removeAttribute("open");
  }
}

async function saveBookEdit(event) {
  event.preventDefault();
  if (!state.editBook || state.isEditingBook) return;
  const form = new FormData();
  form.append("title", els.editTitle.value.trim());
  form.append("author", els.editAuthor.value.trim());
  form.append("remove_cover", els.editRemoveCover.checked ? "true" : "false");
  if (els.editCover.files?.[0]) {
    form.append("cover", els.editCover.files[0]);
  }

  state.isEditingBook = true;
  els.saveBookEdit.disabled = true;
  try {
    const updated = await apiForm(`/books/${state.editBook.id}`, form, { method: "PATCH" });
    state.books = state.books.map((book) => (book.id === updated.id ? updated : book));
    if (state.activeBook?.id === updated.id) state.activeBook = updated;
    renderAll();
    closeEditBook();
    showNotice(t("bookUpdated"));
  } finally {
    state.isEditingBook = false;
    els.saveBookEdit.disabled = false;
  }
}

function getBookCoverFallback(book) {
  return formatBookTitle(book.title).slice(0, 1).toUpperCase() || "B";
}

function isRenderableCoverUrl(value) {
  if (!value || typeof value !== "string") return false;
  const trimmed = value.trim();
  if (trimmed.startsWith("data:image/")) {
    return /^data:image\/(?:png|jpe?g|webp|gif|svg\+xml);base64,[a-z0-9+/=\s]+$/i.test(trimmed);
  }
  if (trimmed.startsWith("https://")) {
    try {
      new URL(trimmed);
      return true;
    } catch (error) {
      return false;
    }
  }
  return false;
}

function renderReader() {
  const book = state.activeBook;
  els.readerAuthor.textContent = book?.author || "";
  els.toggleSearch.disabled = !book;
  els.bookMeta.textContent = book ? formatBookTitle(book.title) : t("chooseBook");
  els.progressMeta.textContent = state.totalChunks ? `${state.currentChunkIndex + 1} / ${state.totalChunks}` : "0 / 0";
  if (!shouldUseVisualReaderPages() || !state.readerPages.length) {
    renderPlainReaderText(state.currentChunk?.text || t("readerEmpty"));
  }

  const progress = state.totalChunks ? ((state.currentChunkIndex + 1) / state.totalChunks) * 100 : 0;
  els.progressFill.style.width = `${Math.max(0, Math.min(100, progress))}%`;
  renderReaderProgressMini(progress);
  els.tapPreviousChunk.disabled = !book || state.currentChunkIndex <= 0;
  els.tapNextChunk.disabled = !book || state.currentChunkIndex >= state.totalChunks - 1;
  els.chunkPreviousButton.disabled = !book || state.currentChunkIndex <= 0;
  els.chunkNextButton.disabled = !book || state.currentChunkIndex >= state.totalChunks - 1;
  els.saveStop.disabled = !book;
  els.readerSearchButton.disabled = !book;
  els.classicReadModeButton.disabled = !book;
  renderWelcome();
  renderSearchResults();
  if (document.body.classList.contains("focus-mode")) {
    updateImmersiveReaderText().catch((error) => showNotice(error.message));
  }
}

function renderReaderProgressMini(progress) {
  if (state.readerSettings.mode === "page" && state.totalChunks) {
    els.readerProgressText.textContent = t("readerVisualProgress", {
      page: state.readerPageCursor + 1,
      loaded: Math.max(1, state.readerPages.length),
      chunk: state.currentChunkIndex + 1,
      total: state.totalChunks,
    });
  } else {
    els.readerProgressText.textContent = state.totalChunks ? `${state.currentChunkIndex + 1} / ${state.totalChunks}` : "0 / 0";
  }
  els.readerProgressMiniFill.style.width = `${Math.max(0, Math.min(100, progress))}%`;
}

async function updateImmersiveReaderText(options = {}) {
  if (!document.body.classList.contains("focus-mode") || !state.activeBook || !state.currentChunk) return;
  if (state.readerSettings.mode === "chunk") {
    renderPlainReaderText(state.currentChunk.text || t("readerEmpty"));
    return;
  }

  if (options.forceRebuild) {
    resetReaderPages();
  }
  await ensureReaderPages();
}

function showUploadedBook(book) {
  if (!els.uploadStatus) return;
  els.uploadStatus.innerHTML = `
    <span>${t("uploaded")}</span>
    <strong></strong>
    <small></small>
  `;
  els.uploadStatus.querySelector("strong").textContent = formatBookTitle(book.title);
  els.uploadStatus.querySelector("small").textContent = t("compactBookMeta", {
    author: book.author || t("authorUnknown"),
    chunks: book.total_chunks,
  });
  els.uploadStatus.classList.remove("hidden");
}

function renderProgress() {
  const status = state.streakStatus;
  els.streakValue.textContent = status?.streak_days ?? "—";
  els.sessionsValue.textContent = status?.sessions ?? "—";
  els.daysValue.textContent = status?.reading_days ?? "—";
  renderWeekStreak();
  const book = state.activeBook;
  document.querySelector("#progressShelf").hidden = !book;
  if (book) {
    const copy = recapNode("span", "book-copy");
    const current = state.currentChunkIndex + 1;
    const track = recapNode("span", "progress-track");
    const fill = recapNode("span", "");
    fill.style.width = Math.min(100, 100 * current / Math.max(1, state.totalChunks)) + "%";
    track.append(fill);
    copy.append(recapNode("strong", "book-title", formatBookTitle(book.title)), track,
      recapNode("span", "book-detail", t("continueMeta", { current, total: state.totalChunks })));
    document.querySelector("#progressBook").replaceChildren(makeCover(book), copy);
  }

  els.activityList.innerHTML = "";
  const activity = state.activity.slice(0, 5);
  if (!activity.length && !status?.recent_dates?.length) {
    const empty = document.createElement("div");
    empty.className = "activity-item";
    empty.textContent = t("localActivity");
    els.activityList.append(empty);
    return;
  }
  activity.forEach(({ key, params }) => {
    const item = document.createElement("div");
    item.className = "activity-item";
    item.textContent = t(key, params);
    els.activityList.append(item);
  });
  const dateFormat = new Intl.DateTimeFormat(state.language, { day: "numeric", month: "long", timeZone: "UTC" });
  for (const date of (status?.recent_dates || []).slice(0, 5 - activity.length)) {
    const item = recapNode("div", "activity-item day-entry");
    const stamp = recapNode("time", "", dateFormat.format(new Date(date)));
    stamp.dateTime = date;
    item.append(recapNode("span", "", "✓  " + t("streakDone")), stamp);
    els.activityList.append(item);
  }
}

function renderWeekStreak() {
  const labels = t("weekDays");
  const status = state.streakStatus;
  const today = new Date(status?.today || Date.now());
  const mondayBasedDay = (today.getUTCDay() + 6) % 7;
  const dates = new Set(status?.week_dates || []);
  document.querySelector("#weekCount").textContent = status ? dates.size + " / 7" : "—";
  document.querySelector("#dayStatus").textContent = status ? t(status.completed_today ? "dayDone" : "dayPending") : "";
  els.weekStreak.replaceChildren();
  labels.forEach((label, index) => {
    const day = new Date(today);
    day.setUTCDate(today.getUTCDate() + index - mondayBasedDay);
    const done = dates.has(day.toISOString().slice(0, 10));
    const item = recapNode("div", "week-streak-day", label);
    item.classList.toggle("today", index === mondayBasedDay);
    item.classList.toggle("done", done);
    item.append(recapNode("span", "", done ? "✓" : String(day.getUTCDate())));
    els.weekStreak.append(item);
  });
}

function renderSettings() {
  const name = state.displayName || t("localReader");
  els.telegramUserInfo.textContent = name;
  document.querySelector("#profileInitial").textContent = name.slice(0, 1).toUpperCase();
  const { fontStep, theme, showZones } = state.readerSettings;
  document.querySelector("#smaller").disabled = fontStep <= -2;
  document.querySelector("#larger").disabled = fontStep >= 3;
  document.querySelector("#smaller").setAttribute("aria-label", t("readerFontDown"));
  document.querySelector("#larger").setAttribute("aria-label", t("readerFontUp"));
  document.querySelector("#zoneSwitch").checked = showZones;
  document.querySelectorAll("[data-paper]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.paper === theme));
  });
}

function setReadingPreference(key, value) {
  state.readerSettings[key] = value;
  applyReaderSettings();
  saveReaderSettings();
  resetReaderPages();
  renderSettings();
}

function formatBookTitle(title) {
  let value = String(title || t("unnamedBook")).trim();
  value = value.replace(/\.(txt|epub|fb2|zip|docx?|rtf)$/gi, "");
  value = value.replace(/^microsoft\s+word\s*[-–—:]*\s*/i, "");
  value = value.replace(/_+/g, " ");
  value = value.replace(/^r[\s.-]+/i, "");
  value = value.replace(/\bfull\s*text\b/gi, "");
  value = value.replace(/\s+\d+\s*$/g, "");
  value = value.replace(/\s+/g, " ").trim().replace(/^[\s._-]+|[\s._-]+$/g, "");
  if (!value) return t("unnamedBook");
  if (/[A-Z]/.test(value) && value === value.toUpperCase()) {
    return value.toLowerCase().replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
  }
  return value;
}

async function searchInBook() {
  if (!state.activeBook) {
    showNotice(t("chooseBookNotice"));
    return;
  }
  const query = els.readerSearchInput.value.trim();
  if (!query) {
    state.searchResults = [];
    renderSearchResults();
    return;
  }
  const data = await api(`/books/${state.activeBook.id}/search?q=${encodeURIComponent(query)}`);
  state.searchResults = data.results || [];
  renderSearchResults();
}

function renderSearchResults() {
  if (!els.readerSearchResults) return;
  els.readerSearchResults.innerHTML = "";
  if (!state.searchResults.length) {
    els.readerSearchResults.classList.add("hidden");
    return;
  }
  state.searchResults.forEach((result) => {
    const item = document.createElement("button");
    item.className = "search-result";
    const meta = document.createElement("span");
    meta.className = "search-result-meta";
    meta.textContent = t("progressChunk", { page: result.page_number, words: result.word_count });
    const snippet = document.createElement("span");
    snippet.className = "search-result-snippet";
    snippet.textContent = result.snippet;
    item.append(meta, snippet);
    item.addEventListener("click", () => {
      readChunk(state.activeBook.id, result.chunk_index, { trackActivity: true }).catch((error) => showNotice(error.message));
      state.searchResults = [];
      renderSearchResults();
    });
    els.readerSearchResults.append(item);
  });
  els.readerSearchResults.classList.remove("hidden");
}

function addActivity(key, params) {
  state.activity.unshift({ key, params });
}

function isBookFinished() {
  return state.activeBook && state.totalChunks > 0 && state.currentChunkIndex >= state.totalChunks - 1;
}

function showNotice(message) {
  if (tg?.showAlert) {
    tg.showAlert(message);
  } else {
    window.alert(message);
  }
}

function telegramLanguage() {
  return tg?.initDataUnsafe?.user?.language_code?.split("-")[0] === "ru" ? "ru" : "uk";
}

async function saveLanguage(language) {
  languageSelect.disabled = true;
  try {
    state.currentUser = await api("/users/me/preferences", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ language }),
    });
  } catch {
    languageSelect.value = state.language;
    showNotice(t("languageError"));
    return;
  } finally {
    languageSelect.disabled = false;
  }
  state.welcomeBonus = "";
  state.welcomeBonusPayload = null;
  setLanguage(language);
  if (state.activeBook) await loadWelcomeBonus(state.activeBook.id);
}

function bindEvents() {
  document.querySelector("#smaller").onclick = () => setReadingPreference("fontStep", state.readerSettings.fontStep - 1);
  document.querySelector("#larger").onclick = () => setReadingPreference("fontStep", state.readerSettings.fontStep + 1);
  document.querySelector("#zoneSwitch").onchange = (event) => setReadingPreference("showZones", event.target.checked);
  document.querySelectorAll("[data-paper]").forEach((button) => {
    button.onclick = () => setReadingPreference("theme", button.dataset.paper);
  });
  els.librarySearch.addEventListener("input", renderLibrary);
  els.addToggle.addEventListener("click", () => toggleImport(els.importPanel.classList.contains("hidden")));
  document.querySelector("#firstBook").addEventListener("click", () => toggleImport(true));
  languageSelect.addEventListener("change", () => saveLanguage(languageSelect.value));
  els.refreshBooks.addEventListener("click", () => loadBooks().catch((error) => showNotice(error.message)));
  els.uploadBook.addEventListener("click", () => uploadBook().catch((error) => showNotice(error.message)));
  els.bookFile.addEventListener("change", () => {
    if (els.bookFile.files?.[0]) {
      els.uploadStatus.innerHTML = `<span>${t("selectedFile")}</span><strong>${formatBookTitle(els.bookFile.files[0].name)}</strong><small>${t("selectedFileHint")}</small>`;
      els.uploadStatus.classList.remove("hidden");
    }
  });
  els.readerSearchButton.addEventListener("click", () => searchInBook().catch((error) => showNotice(error.message)));
  els.readerSearchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      searchInBook().catch((error) => showNotice(error.message));
    }
  });
  els.continueReading.addEventListener("click", () => {
    if (state.activeBook) {
      readChunk(state.activeBook.id, state.currentChunkIndex, { trackActivity: true })
        .then(() => {
          navigate("reader");
          openClassicReadMode();
        })
        .catch((error) => showNotice(error.message));
    }
  });
  els.quickSession.addEventListener("click", () => startSession(3).catch((error) => showNotice(error.message)));
  els.tapPreviousChunk.addEventListener("click", () => moveChunk(-1).catch((error) => showNotice(error.message)));
  els.tapNextChunk.addEventListener("click", () => moveChunk(1).catch((error) => showNotice(error.message)));
  els.chunkPreviousButton.addEventListener("click", () => moveChunk(-1).catch((error) => showNotice(error.message)));
  els.chunkNextButton.addEventListener("click", () => moveChunk(1).catch((error) => showNotice(error.message)));
  els.toggleReaderOverlay.addEventListener("click", () => toggleReaderOverlay());
  els.saveStop.addEventListener("click", () => saveProgress().catch((error) => showNotice(error.message)));
  els.classicReadModeButton.addEventListener("click", () => {
    openClassicReadMode();
  });
  els.exitFocusMode.addEventListener("click", () => {
    setFocusMode(false);
  });
  els.overlayExit.addEventListener("click", () => {
    setFocusMode(false);
  });
  els.overlaySave.addEventListener("click", () => saveProgress().catch((error) => showNotice(error.message)));
  els.readerFontDown.addEventListener("click", () => changeReaderFont(-1));
  els.readerFontUp.addEventListener("click", () => changeReaderFont(1));
  els.readerThemeToggle.addEventListener("click", () => cycleReaderTheme());
  els.readerModeToggle.addEventListener("click", () => toggleReaderMode().catch((error) => showNotice(error.message)));
  els.readerZonesToggle.addEventListener("click", () => toggleReaderZones());
  els.toggleSearch.addEventListener("click", () => {
    const hidden = els.readerSearch.classList.toggle("hidden");
    els.toggleSearch.setAttribute("aria-expanded", String(!hidden));
    if (!hidden) els.readerSearchInput.focus();
  });
  els.toggleWelcomeBonus.addEventListener("click", openRecap);
  els.welcomePreviewCard.addEventListener("click", openRecap);
  els.closeWelcomeBonus.addEventListener("click", () => els.welcomeBonus.close());
  els.welcomeBonus.addEventListener("click", (event) => {
    if (event.target !== els.welcomeBonus) return;
    const bounds = els.welcomeBonus.getBoundingClientRect();
    if (event.clientY < bounds.top || event.clientX < bounds.left || event.clientX > bounds.right) {
      els.welcomeBonus.close();
    }
  });
  els.recapContinue.addEventListener("click", () => {
    els.welcomeBonus.close();
    if (state.screen === "home") els.continueReading.click();
    else openClassicReadMode();
  });
  els.editBookForm.addEventListener("submit", (event) => saveBookEdit(event).catch((error) => showNotice(error.message)));
  els.closeEditBook.addEventListener("click", closeEditBook);
  els.cancelEditBook.addEventListener("click", closeEditBook);
  els.editBookDialog.addEventListener("click", (event) => {
    if (event.target === els.editBookDialog) closeEditBook();
  });

  els.navItems.forEach((button) => {
    button.addEventListener("click", () => navigate(button.dataset.screenTarget));
  });
  els.screenLinks.forEach((button) => {
    button.addEventListener("click", () => navigate(button.dataset.goScreen));
  });
  els.depthButtons.forEach((button) => {
    button.addEventListener("click", () =>
      changeDepth(button.dataset.bonusType).catch((error) => showNotice(error.message))
    );
  });
  window.addEventListener("resize", syncViewportHeight);
  window.addEventListener("orientationchange", () => scheduleReaderRepagination(240));
  window.addEventListener("keydown", (event) => {
    if (!document.body.classList.contains("focus-mode")) return;
    if (event.key === "ArrowLeft") moveChunk(-1).catch((error) => showNotice(error.message));
    if (event.key === "ArrowRight") moveChunk(1).catch((error) => showNotice(error.message));
    if (event.key === "Escape") setFocusMode(false);
  });
  els.screens.forEach((screen) => {
    screen.addEventListener("scroll", syncHeaderState, { passive: true });
  });
  bindReaderSwipe();
}

function syncHeaderState() {
  const activeScreen = document.querySelector(".screen.active");
  const scrolled = Boolean(activeScreen && activeScreen.scrollTop > 18);
  els.topbar.classList.toggle("is-condensed", scrolled);
}

function bindReaderSwipe() {
  let startX = 0;
  let startY = 0;
  els.chunkText.addEventListener(
    "touchstart",
    (event) => {
      if (!document.body.classList.contains("focus-mode")) return;
      const touch = event.changedTouches[0];
      startX = touch.clientX;
      startY = touch.clientY;
    },
    { passive: true },
  );
  els.chunkText.addEventListener(
    "touchend",
    (event) => {
      if (!document.body.classList.contains("focus-mode")) return;
      const touch = event.changedTouches[0];
      const deltaX = touch.clientX - startX;
      const deltaY = touch.clientY - startY;
      if (Math.abs(deltaX) < 48 || Math.abs(deltaX) < Math.abs(deltaY) * 1.4) return;
      moveChunk(deltaX < 0 ? 1 : -1).catch((error) => showNotice(error.message));
    },
    { passive: true },
  );
}

function toggleReaderOverlay() {
  if (!document.body.classList.contains("focus-mode")) return;
  setReaderOverlayVisible(!state.readerControlsVisible);
}

function revealReaderOverlay(delay = 2600) {
  if (!document.body.classList.contains("focus-mode")) return;
  setReaderOverlayVisible(true, delay);
}

function setReaderOverlayVisible(visible, delay = 0) {
  state.readerControlsVisible = visible;
  const inFocusMode = document.body.classList.contains("focus-mode");
  els.readerOverlay.classList.toggle("hidden", !inFocusMode && !visible);
  if (inFocusMode) {
    els.readerOverlay.classList.remove("hidden");
  }
  document.body.classList.toggle("reader-controls-visible", visible);
  if (state.readerOverlayTimer) {
    window.clearTimeout(state.readerOverlayTimer);
    state.readerOverlayTimer = null;
  }
  if (visible && delay) {
    state.readerOverlayTimer = window.setTimeout(() => setReaderOverlayVisible(false), delay);
  }
}

function setFocusMode(enabled) {
  els.classicReadModeButton.classList.toggle("active", enabled);
  els.classicReadModeButton.setAttribute("aria-pressed", enabled ? "true" : "false");
  document.body.classList.toggle("focus-mode", enabled);
  els.exitFocusMode.classList.toggle("hidden", !enabled);
  if (enabled) {
    navigate("reader");
    if (els.welcomeBonus.open) els.welcomeBonus.close();
    applyReaderSettings();
    syncViewportHeight();
    syncSafeArea();
    updateImmersiveReaderText({ forceRebuild: true }).catch((error) => showNotice(error.message));
    revealReaderOverlay(2600);
  } else {
    setReaderOverlayVisible(false);
  }
  syncViewportHeight();
}

async function init() {
  setupTelegram();
  let initialLanguage = telegramLanguage();
  try { initialLanguage = localStorage.getItem(languageKey) || initialLanguage; } catch {}
  setLanguage(initialLanguage);
  loadReaderSettings();
  bindEvents();
  setLoadingVisible(true);
  await loadCurrentUser();
  navigate("home");
  await loadStreak();
  await loadBooks();
}

init()
  .catch((error) => showNotice(error.message))
  .finally(() => setLoadingVisible(false));
