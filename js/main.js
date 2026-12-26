/**
 * STANFORD Educational Center - Main JavaScript
 * Functional Teacher Pagination, Modals, Lightbox, Mobile Nav, Phone Mask, ScrollSpy,
 * Light/Dark Theme Switcher, and Trilingual i18n (RU, EN, UZ) with Device Language Auto-Detection
 */

// Current Language State
let currentLang = "ru";

// Teachers State (Load More)
let teachersVisibleCount = 3;
const teachersStep = 3;

// Helper: Escape HTML strings
// Safe localStorage access: storage may be blocked (Safari with cookies blocked, in-app browsers)
function safeGet(key) {
  try {
    return window.localStorage.getItem(key);
  } catch (e) {
    return null;
  }
}

function safeSet(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch (e) {}
}

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Get current teachers list according to language
function getTeachersList() {
  if (window.multilingualTeachers && window.multilingualTeachers[currentLang]) {
    return window.multilingualTeachers[currentLang];
  }
  if (window.multilingualTeachers && window.multilingualTeachers.ru) {
    return window.multilingualTeachers.ru;
  }
  return [];
}

// Render Teacher Cards (Theme & Language responsive)
function renderTeachers() {
  const container = document.getElementById("teachers-cards-container");
  if (!container) return;

  const teachersList = getTeachersList();
  if (teachersVisibleCount > teachersList.length) {
    teachersVisibleCount = teachersList.length;
  }
  if (teachersVisibleCount < 3 && teachersList.length >= 3) {
    teachersVisibleCount = 3;
  }

  const teachersToDisplay = teachersList.slice(0, teachersVisibleCount);
  const t = (window.translations && window.translations[currentLang]) || window.translations.ru;

  container.innerHTML = teachersToDisplay.map((teacher, index) => {
    return `
      <div class="bg-white dark:bg-[#141414] rounded-2xl p-6 border border-neutral-200 dark:border-neutral-800 hover:border-[#FF6B00]/70 dark:hover:border-[#FF6B00]/60 transition-all duration-300 flex flex-col justify-between group hover:shadow-[0_12px_35px_-10px_rgba(255,107,0,0.22)] shadow-sm dark:shadow-none animate-fade-in" style="animation-delay: ${(index % 3) * 80}ms">
        <div>
          <!-- Teacher Photo with Geometric Frame & Badge -->
          <div class="relative mb-5 overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800 group-hover:border-[#FF6B00]/40 transition-colors">
            <div class="aspect-[4/3] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-900">
              ${teacher.photo ? `<img src="${escapeHtml(teacher.photo)}" alt="${escapeHtml(teacher.name)}" class="w-full h-full object-cover" loading="lazy" />` :
                `<div aria-hidden="true" class="flex items-center justify-center w-full h-full font-display font-bold" style="background:radial-gradient(ellipse at 50% 38%,#50270e,#181410 75%);color:#ffac53;font-size:clamp(3rem,6vw,5rem);letter-spacing:.04em">${escapeHtml(teacher.initials)}</div>`}
            </div>
            <div class="absolute inset-0 bg-gradient-to-t from-black/40 dark:from-[#141414] via-transparent to-transparent opacity-60"></div>
            
          </div>

          <!-- Subject + Experience Orange-Yellow Badge -->
          <div class="mb-3">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-bold bg-[#FFB800]/15 text-[#B45309] dark:text-[#FFB800] border border-[#FFB800]/30 shadow-xs">
              <span class="w-1.5 h-1.5 rounded-full bg-[#FF6B00]"></span>
              <span>${escapeHtml(teacher.badgeText)}</span>
            </span>
          </div>

          <!-- Full Name -->
          <h3 class="text-xl sm:text-2xl font-bold font-display text-neutral-900 dark:text-white mb-2 group-hover:text-[#FF6B00] transition-colors">
            ${escapeHtml(teacher.name)}
          </h3>

        </div>

        <!-- Teacher enrollment -->
        <div class="pt-4 border-t border-neutral-200 dark:border-neutral-800/80">
          <button 
            type="button" 
            onclick="openTeacherEnroll(${teacher.id})"
            class="w-full py-2.5 px-4 rounded-xl text-sm font-semibold bg-neutral-100 dark:bg-[#1A1A1A] text-neutral-900 dark:text-white border border-neutral-300 dark:border-neutral-700/80 hover:border-[#FF6B00] hover:bg-[#FF6B00] hover:text-white transition-all duration-300 flex items-center justify-center gap-2 group/btn cursor-pointer"
          >
            <span>${escapeHtml(t.teachersCardBtn)}</span>
            <svg class="w-4 h-4 text-[#FF6B00] group-hover/btn:text-white group-hover/btn:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>
    `;
  }).join("");

  updateTeachersControlsUI();
}

// Handler for "Показать еще" / Load More Teachers button
function loadMoreTeachers() {
  const teachersList = getTeachersList();
  if (teachersVisibleCount < teachersList.length) {
    teachersVisibleCount = Math.min(teachersVisibleCount + teachersStep, teachersList.length);
    renderTeachers();
  }
}

// Update Teachers Controls UI (Counter & Load More Button visibility)
function updateTeachersControlsUI() {
  const teachersList = getTeachersList();
  const total = teachersList.length;
  const shown = Math.min(teachersVisibleCount, total);
  const t = (window.translations && window.translations[currentLang]) || window.translations.ru;

  // Counter text (e.g. "Показано 3 из 9 преподавателей")
  const counterEl = document.getElementById("teachers-page-info");
  if (counterEl) {
    const textTemplate = t.teachersCountInfo || "Показано {shown} из {total} преподавателей";
    counterEl.textContent = textTemplate
      .replace("{shown}", shown)
      .replace("{total}", total);
  }

  // Load More Button visibility (hide when all teachers are displayed)
  const loadMoreContainer = document.getElementById("teachers-load-more-container");
  if (loadMoreContainer) {
    if (shown >= total) {
      loadMoreContainer.classList.add("hidden");
    } else {
      loadMoreContainer.classList.remove("hidden");
    }
  }
}

// --- INTERNATIONALIZATION (i18n) ENGINE ---
// Language explicitly set in the URL (?lang=ru|en|uz), or null
function getUrlLang() {
  try {
    const lang = new URLSearchParams(window.location.search).get("lang");
    return ["ru", "en", "uz"].includes(lang) ? lang : null;
  } catch (e) {
    return null;
  }
}

// Keeps SEO tags in sync with the active language version
function updateSeoForLang(lang) {
  const locales = { ru: "ru_RU", en: "en_US", uz: "uz_UZ" };
  const ogLocale = document.querySelector('meta[property="og:locale"]');
  if (ogLocale) ogLocale.setAttribute("content", locales[lang]);

  // Each ?lang= version is canonical to itself; the root page stays canonical to "/"
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) {
    const url = new URL(canonical.getAttribute("href"));
    if (getUrlLang()) url.searchParams.set("lang", lang);
    else url.searchParams.delete("lang");
    canonical.setAttribute("href", url.toString());
  }
}

function detectDefaultLanguage() {
  // 0. Language version from the URL has priority
  const urlLang = getUrlLang();
  if (urlLang) return urlLang;

  // 1. Check user previously saved choice
  const savedLang = safeGet("stanford_lang");
  if (savedLang && ["ru", "en", "uz"].includes(savedLang)) {
    return savedLang;
  }

  // 2. Check window initial from anti-flicker script
  if (window.__initialLang && ["ru", "en", "uz"].includes(window.__initialLang)) {
    return window.__initialLang;
  }

  // 3. Check system device language
  const browserLangs = navigator.languages ? [...navigator.languages] : [navigator.language || ""];
  for (const l of browserLangs) {
    if (!l) continue;
    const code = l.toLowerCase().split("-")[0];
    if (code === "ru") return "ru";
    if (code === "uz") return "uz";
    if (code === "en") return "en";
  }

  // 4. Default fallback: if system language is not ru or uz, use eng!
  return "en";
}

function applyTranslations(lang) {
  if (!window.translations || !window.translations[lang]) return;
  const dict = window.translations[lang];

  // 1. Text content replacement (data-i18n)
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  // 2. Placeholders replacement (data-i18n-placeholder)
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key] !== undefined) {
      el.setAttribute("placeholder", dict[key]);
    }
  });

  // 3. Titles / Tooltips (data-i18n-title)
  document.querySelectorAll("[data-i18n-title]").forEach(el => {
    const key = el.getAttribute("data-i18n-title");
    if (dict[key] !== undefined) {
      el.setAttribute("title", dict[key]);
    }
  });

  // 4. Form course selection options
  const optEnglish = document.querySelectorAll("option[value='english']");
  optEnglish.forEach(o => { o.textContent = dict.formCourseOptEnglish || "English Language (IELTS)"; });

  const optBioChem = document.querySelectorAll("option[value='biochem']");
  optBioChem.forEach(o => { o.textContent = dict.formCourseOptBioChem || "Biology & Chemistry (Medical)"; });

  const optMath = document.querySelectorAll("option[value='math']");
  optMath.forEach(o => { o.textContent = dict.formCourseOptMath || "Mathematics (SAT / Entrance)"; });

  const optConsult = document.querySelectorAll("option[value='consult']");
  optConsult.forEach(o => { o.textContent = dict.formCourseOptConsult || "Consultation"; });

  const optGeneral = document.querySelectorAll("option[value='general']");
  optGeneral.forEach(o => { o.textContent = dict.enrollModalOptGeneral || "Individual Program"; });

  // 5. Update Page Title and Meta Description for SEO
  if (dict.pageTitle) {
    document.title = dict.pageTitle;
  }
  if (dict.pageDescription) {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.pageDescription);
  }
  // Social tags mirror the same title/description (single source: translations.js)
  const seoTags = {
    'meta[property="og:title"]': dict.pageTitle,
    'meta[name="twitter:title"]': dict.pageTitle,
    'meta[property="og:description"]': dict.pageDescription,
    'meta[name="twitter:description"]': dict.pageDescription
  };
  Object.entries(seoTags).forEach(([selector, value]) => {
    const el = document.querySelector(selector);
    if (el && value) el.setAttribute("content", value);
  });
}

function updateLanguageUI(lang) {
  const upper = lang.toUpperCase();

  // Desktop slidebar active code
  const codeEl = document.getElementById("active-lang-code");
  if (codeEl) codeEl.textContent = upper;

  // Mobile active badge
  const mobCodeEl = document.getElementById("mobile-active-lang");
  if (mobCodeEl) mobCodeEl.textContent = upper;

  // Desktop slidebar options (slide-down menu)
  document.querySelectorAll("[data-slide-btn]").forEach(btn => {
    const btnLang = btn.getAttribute("data-slide-btn");
    const checkEl = btn.querySelector(".desk-check");
    if (btnLang === lang) {
      btn.className = "w-full flex items-center justify-between px-3 py-2 rounded-xl bg-[#FF6B00]/15 text-[#FF6B00] dark:text-[#FF6B00] border border-[#FF6B00]/30 text-xs font-bold transition-all cursor-pointer text-left select-none";
      if (checkEl) checkEl.classList.remove("hidden");
    } else {
      btn.className = "w-full flex items-center justify-between px-3 py-2 rounded-xl text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-[#1A1A1A] hover:text-neutral-900 dark:hover:text-white border border-transparent text-xs font-semibold transition-all cursor-pointer text-left select-none";
      if (checkEl) checkEl.classList.add("hidden");
    }
  });

  // Mobile slidebar options
  document.querySelectorAll("[data-mob-slide-btn]").forEach(btn => {
    const btnLang = btn.getAttribute("data-mob-slide-btn");
    const checkEl = btn.querySelector(".mob-check");
    if (btnLang === lang) {
      btn.className = "lang-mob-item w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#FF6B00]/15 text-[#FF6B00] border border-[#FF6B00]/30 font-bold transition-all cursor-pointer text-left shadow-xs";
      if (checkEl) checkEl.classList.remove("hidden");
    } else {
      btn.className = "lang-mob-item w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-[#1A1A1A] font-semibold transition-all cursor-pointer text-left border border-transparent";
      if (checkEl) checkEl.classList.add("hidden");
    }
  });

  // Legacy buttons if present
  document.querySelectorAll("[data-lang-btn]").forEach(btn => {
    const btnLang = btn.getAttribute("data-lang-btn");
    if (btnLang === lang) {
      btn.className = "px-2.5 py-1 rounded-lg bg-[#FF6B00] text-white shadow-xs cursor-pointer font-bold";
    } else {
      btn.className = "px-2.5 py-1 rounded-lg text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white cursor-pointer font-bold";
    }
  });
}

// --- LANGUAGE SLIDEBAR INTERACTION ---
function toggleLangSlidebar(e) {
  if (e) e.stopPropagation();
  const menu = document.getElementById("lang-slidebar-menu");
  const trigger = document.getElementById("lang-trigger-btn");
  if (!menu) return;

  const isExpanded = menu.classList.contains("expanded");
  if (isExpanded) {
    menu.classList.remove("expanded");
    if (trigger) {
      trigger.setAttribute("aria-expanded", "false");
      trigger.classList.remove("active-dropdown");
    }
  } else {
    menu.classList.add("expanded");
    if (trigger) {
      trigger.setAttribute("aria-expanded", "true");
      trigger.classList.add("active-dropdown");
    }
  }
}

function selectLanguageWithSlidebar(lang, e) {
  if (e) e.stopPropagation();
  setLanguage(lang, true);

  // Smooth collapse after selection
  setTimeout(() => {
    const menu = document.getElementById("lang-slidebar-menu");
    const trigger = document.getElementById("lang-trigger-btn");
    if (menu) menu.classList.remove("expanded");
    if (trigger) {
      trigger.setAttribute("aria-expanded", "false");
      trigger.classList.remove("active-dropdown");
    }
  }, 160);
}

function toggleMobileLangSlidebar() {
  const container = document.getElementById("mobile-lang-container");
  const body = document.getElementById("mobile-lang-slidebar-body");
  const chevron = document.getElementById("mobile-lang-chevron");
  const badge = document.getElementById("mobile-active-lang");
  if (!body) return;

  const isExpanded = body.classList.contains("expanded");
  if (isExpanded) {
    body.classList.remove("expanded");
    if (chevron) chevron.classList.remove("expanded");
    if (container) container.classList.remove("expanded");
  } else {
    body.classList.add("expanded");
    if (chevron) chevron.classList.add("expanded");
    if (container) container.classList.add("expanded");
    if (badge) {
      badge.classList.remove("badge-pop");
      void badge.offsetWidth; // trigger reflow
      badge.classList.add("badge-pop");
    }
  }
}

function selectMobileLangAndCollapse(lang) {
  setLanguage(lang, true);
  const badge = document.getElementById("mobile-active-lang");
  if (badge) {
    badge.classList.remove("badge-pop");
    void badge.offsetWidth;
    badge.classList.add("badge-pop");
  }
  setTimeout(() => {
    const container = document.getElementById("mobile-lang-container");
    const body = document.getElementById("mobile-lang-slidebar-body");
    const chevron = document.getElementById("mobile-lang-chevron");
    if (body) body.classList.remove("expanded");
    if (chevron) chevron.classList.remove("expanded");
    if (container) container.classList.remove("expanded");
  }, 190);
}

function setLanguage(lang, fromUser = false) {
  if (!["ru", "en", "uz"].includes(lang)) lang = "en";
  currentLang = lang;
  document.documentElement.setAttribute("lang", lang);

  // Only a manual choice is remembered; auto-detected language keeps following the device.
  // A manual switch also updates the address so the link opens the same language version
  if (fromUser) safeSet("stanford_lang", lang);
  if (fromUser && window.history && window.history.replaceState) {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", lang);
    window.history.replaceState(null, "", url);
  }

  applyTranslations(lang);
  updateSeoForLang(lang);
  renderTeachers();
  updateLanguageUI(lang);
}

// --- THEME SWITCHER (LIGHT / DARK) ---
function applyTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.stanfordTheme = isDark ? "dark" : "light";
  updateThemeIcons(isDark);
}

function toggleTheme() {
  applyTheme(document.documentElement.dataset.stanfordTheme === "dark" ? "light" : "dark");
}

window.addEventListener("pageshow", event => {
  if (event.persisted) applyTheme("light");
});

function updateThemeIcons(isDark) {
  const sunSvg = `
    <svg class="w-5 h-5 text-[#FFB800] transition-transform duration-300 hover:rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  `;
  const moonSvg = `
    <svg class="w-5 h-5 text-neutral-700 transition-transform duration-300 hover:-rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
  `;

  const t = (window.translations && window.translations[currentLang]) || window.translations.ru;
  const desktopBtn = document.getElementById("theme-toggle-btn");
  const mobileBtn = document.getElementById("mobile-theme-toggle-btn");

  if (desktopBtn) {
    desktopBtn.innerHTML = isDark ? sunSvg : moonSvg;
    desktopBtn.setAttribute("title", isDark ? t.themeLight : t.themeDark);
    desktopBtn.setAttribute("aria-label", isDark ? t.themeLight : t.themeDark);
  }

  if (mobileBtn) {
    mobileBtn.innerHTML = `
      <div class="flex items-center gap-2.5">
        ${isDark ? sunSvg : moonSvg}
        <span class="text-sm font-semibold text-neutral-800 dark:text-neutral-200">
          ${isDark ? t.themeLight : t.themeDark}
        </span>
      </div>
    `;
    mobileBtn.setAttribute("aria-label", isDark ? t.themeLight : t.themeDark);
  }
}

// --- CERTIFICATE DETAIL LIGHTBOX / MODAL ---
function openTeacherCertificate(teacherId, certIdx) {
  const teachersList = getTeachersList();
  const teacher = teachersList.find(t => t.id === teacherId);
  if (!teacher || !teacher.certificates || !teacher.certificates[certIdx]) return;
  const cert = teacher.certificates[certIdx];
  openCertificateDetail(teacher.name, cert.name, cert.issuer, cert.year, cert.badge);
}

function openTeacherEnroll(teacherId) {
  const teachersList = getTeachersList();
  const teacher = teachersList.find(t => t.id === teacherId);
  const t = (window.translations && window.translations[currentLang]) || window.translations.ru;
  if (!teacher) return;
  openEnrollModal(teacher.course, `${t.teachersCardBtn}: ${teacher.name}`);
}

function openCertificateDetail(teacherName, certName, issuer, year, badge) {
  const modal = document.getElementById("cert-modal");
  if (!modal) return;

  const t = (window.translations && window.translations[currentLang]) || window.translations.ru;

  document.getElementById("cert-modal-teacher").textContent = teacherName;
  document.getElementById("cert-modal-title").textContent = certName;
  document.getElementById("cert-modal-issuer").textContent = issuer;
  document.getElementById("cert-modal-year").textContent = year;
  document.getElementById("cert-modal-badge").textContent = badge;
  document.getElementById("cert-modal-verified-text").textContent = t.certModalVerified;

  modal.classList.add("active");
  document.body.classList.add("overflow-hidden");
}

function closeCertificateModal() {
  const modal = document.getElementById("cert-modal");
  if (!modal) return;
  modal.classList.remove("active");
  document.body.classList.remove("overflow-hidden");
}

// --- ENROLLMENT MODAL ---
function openEnrollModal(preferredCourse = "", extraComment = "") {
  const modal = document.getElementById("enroll-modal");
  if (!modal) return;

  const selectEl = document.getElementById("enroll-course-select");
  if (selectEl && preferredCourse) {
    const val = preferredCourse.toLowerCase();
    if (val.includes("англ") || val.includes("ielts") || val.includes("eng")) {
      selectEl.value = "english";
    } else if (val.includes("биол") || val.includes("хим") || val.includes("bio") || val.includes("chem")) {
      selectEl.value = "biochem";
    } else if (val.includes("матем") || val.includes("sat") || val.includes("math")) {
      selectEl.value = "math";
    } else if (val === "history") {
      selectEl.value = "history";
    } else {
      selectEl.value = "general";
    }
  }

  const commentInput = document.getElementById("enroll-comment-input");
  if (commentInput && extraComment) {
    commentInput.value = extraComment;
  }

  modal.classList.add("active");
  document.body.classList.add("overflow-hidden");

  // Focus on name input
  setTimeout(() => {
    const nameInput = document.getElementById("enroll-name");
    if (nameInput) nameInput.focus();
  }, 150);
}

function closeEnrollModal() {
  const modal = document.getElementById("enroll-modal");
  if (!modal) return;
  modal.classList.remove("active");
  document.body.classList.remove("overflow-hidden");
}

// --- MOBILE MENU ---
function openMobileMenu(e) {
  if (e) e.stopPropagation();
  const mobileMenu = document.getElementById("mobile-menu");
  if (!mobileMenu) return;
  mobileMenu.classList.add("open");
  mobileMenu.setAttribute("aria-hidden", "false");
  document.body.classList.add("overflow-hidden");
}

function closeMobileMenu(e) {
  if (e) e.stopPropagation();
  const mobileMenu = document.getElementById("mobile-menu");
  if (!mobileMenu) return;
  mobileMenu.classList.remove("open");
  mobileMenu.setAttribute("aria-hidden", "true");
  document.body.classList.remove("overflow-hidden");
}

function toggleMobileMenu(e) {
  if (e) e.stopPropagation();
  const mobileMenu = document.getElementById("mobile-menu");
  if (!mobileMenu) return;

  const isOpen = mobileMenu.classList.contains("open");
  if (isOpen) {
    closeMobileMenu(e);
  } else {
    openMobileMenu(e);
  }
}

// --- TOAST NOTIFICATION ---
function showToast(message) {
  const toast = document.getElementById("site-toast");
  const textEl = document.getElementById("toast-text");
  if (!toast || !textEl) return;

  textEl.textContent = message;
  toast.classList.remove("translate-y-24", "opacity-0");
  toast.classList.add("translate-y-0", "opacity-100");

  setTimeout(() => {
    toast.classList.remove("translate-y-0", "opacity-100");
    toast.classList.add("translate-y-24", "opacity-0");
  }, 4500);
}

// --- PHONE INPUT MASK (UZBEKISTAN +998) ---
function setupPhoneMask(input) {
  if (!input) return;

  input.addEventListener("input", () => {
    let raw = input.value.replace(/\D/g, "");
    if (!raw) {
      input.value = "";
      return;
    }

    // Auto-normalize Uzbek prefix
    if (raw.startsWith("998")) {
      // already starts with 998
    } else if (raw.startsWith("8")) {
      raw = "998" + raw.substring(1);
    } else {
      raw = "998" + raw;
    }

    // Limit to 12 digits: 998 + 9 local digits
    raw = raw.substring(0, 12);

    let formatted = "+998";
    if (raw.length > 3) {
      formatted += " (" + raw.substring(3, 5);
    }
    if (raw.length >= 5) {
      formatted += ") " + raw.substring(5, 8);
    }
    if (raw.length >= 8) {
      formatted += "-" + raw.substring(8, 10);
    }
    if (raw.length >= 10) {
      formatted += "-" + raw.substring(10, 12);
    }

    input.value = formatted;
  });

  input.addEventListener("focus", () => {
    if (!input.value) {
      input.value = "+998 (";
    }
  });

  input.addEventListener("blur", () => {
    if (input.value === "+998 (" || input.value === "+998" || input.value === "+998 ") {
      input.value = "";
    }
  });
}

// --- EXPOSE GLOBALS FOR INLINE ONCLICK HANDLERS ---
window.renderTeachers = renderTeachers;
window.loadMoreTeachers = loadMoreTeachers;
window.openCertificateDetail = openCertificateDetail;
window.openTeacherCertificate = openTeacherCertificate;
window.openTeacherEnroll = openTeacherEnroll;
window.closeCertificateModal = closeCertificateModal;
window.openEnrollModal = openEnrollModal;
window.closeEnrollModal = closeEnrollModal;
window.openMobileMenu = openMobileMenu;
window.closeMobileMenu = closeMobileMenu;
window.toggleMobileMenu = toggleMobileMenu;
window.toggleTheme = toggleTheme;
window.setLanguage = setLanguage;
window.toggleLangSlidebar = toggleLangSlidebar;
window.selectLanguageWithSlidebar = selectLanguageWithSlidebar;
window.toggleMobileLangSlidebar = toggleMobileLangSlidebar;
window.selectMobileLangAndCollapse = selectMobileLangAndCollapse;
window.showToast = showToast;

// --- INITIALIZE APPLICATION ---
document.addEventListener("DOMContentLoaded", () => {
  // Start each visit in light mode.
  applyTheme("light");

  // 2. Initialize Language from storage or device system language (default to eng if not ru or uz)
  const initialLang = detectDefaultLanguage();
  setLanguage(initialLang);

  // 3. Setup Phone Masks
  setupPhoneMask(document.getElementById("contact-phone"));
  setupPhoneMask(document.getElementById("enroll-phone"));

  // 4. Mobile Menu Listeners
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenuClose = document.getElementById("mobile-menu-close");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", openMobileMenu);
  }
  if (mobileMenuClose) {
    mobileMenuClose.addEventListener("click", closeMobileMenu);
  }
  mobileLinks.forEach(link => {
    link.addEventListener("click", closeMobileMenu);
  });

  // 5. Header background shadow on scroll
  const header = document.getElementById("main-header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 30) {
      header.classList.add("bg-white/95", "dark:bg-[#0A0A0A]/95", "backdrop-blur-md", "border-b", "border-neutral-200", "dark:border-neutral-800/80", "shadow-md", "dark:shadow-2xl");
      header.classList.remove("bg-white/80", "dark:bg-[#0A0A0A]/80");
    } else {
      header.classList.remove("bg-white/95", "dark:bg-[#0A0A0A]/95", "shadow-md", "dark:shadow-2xl");
      header.classList.add("bg-white/80", "dark:bg-[#0A0A0A]/80");
    }
  });

  // 6. ScrollSpy - Active Navigation Link
  const navLinks = document.querySelectorAll("#desktop-nav a");
  const sections = ["hero", "about", "courses", "teachers", "alumni", "contacts"];

  function updateScrollSpy() {
    let currentSection = "hero";
    const scrollPosition = window.scrollY + 160;

    // Check if scrolled to bottom of page (guarantee contacts highlight)
    const isBottom = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 60);

    if (isBottom) {
      currentSection = "contacts";
    } else {
      sections.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          // getBoundingClientRect().top + window.scrollY calculates true absolute page position
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (top <= scrollPosition) {
            currentSection = id;
          }
        }
      });
    }

    navLinks.forEach(link => {
      const href = link.getAttribute("href")?.replace("#", "");
      if (href === currentSection) {
        link.classList.add("text-[#FF6B00]", "font-bold");
        link.classList.remove("text-neutral-600", "dark:text-neutral-300");
      } else {
        link.classList.remove("text-[#FF6B00]", "font-bold");
        link.classList.add("text-neutral-600", "dark:text-neutral-300");
      }
    });
  }

  window.addEventListener("scroll", updateScrollSpy, { passive: true });
  updateScrollSpy();

  // 7. Modal Backdrop click & Escape key listeners
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeEnrollModal();
      closeCertificateModal();
      closeMobileMenu();
      const menu = document.getElementById("lang-slidebar-menu");
      const trigger = document.getElementById("lang-trigger-btn");
      if (menu && menu.classList.contains("expanded")) {
        menu.classList.remove("expanded");
        if (trigger) {
          trigger.setAttribute("aria-expanded", "false");
          trigger.classList.remove("active-dropdown");
        }
      }
    }
  });

  const modals = [
    document.getElementById("enroll-modal"),
    document.getElementById("cert-modal")
  ];

  modals.forEach(m => {
    if (m) {
      m.addEventListener("click", (e) => {
        if (e.target === m) {
          closeEnrollModal();
          closeCertificateModal();
        }
      });
    }
  });

  // 8. Handle Enroll Form in Modal
  const enrollForm = document.getElementById("enroll-form");
  if (enrollForm) {
    enrollForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const t = (window.translations && window.translations[currentLang]) || window.translations.ru;
      const submitBtn = enrollForm.querySelector("button[type='submit']");
      const originalText = submitBtn.innerHTML;

      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg class="animate-spin h-5 w-5 text-white inline-block mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
        </svg>
        ${escapeHtml(t.formSubmitting)}
      `;

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        enrollForm.reset();
        closeEnrollModal();
        showToast(t.formSuccessToast);
      }, 700);
    });
  }

  // 9. Handle Quick Contact Form (Section 5)
  const contactForm = document.getElementById("quick-contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const t = (window.translations && window.translations[currentLang]) || window.translations.ru;
      const submitBtn = contactForm.querySelector("button[type='submit']");
      const originalText = submitBtn.innerHTML;

      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg class="animate-spin h-5 w-5 text-white inline-block mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
        </svg>
        ${escapeHtml(t.formSubmitting)}
      `;

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        contactForm.reset();
        showToast(t.quickSuccessToast);
      }, 700);
    });
  }

  // 11. Close desktop language slidebar when clicking outside
  document.addEventListener("click", (e) => {
    const slidebarWrapper = document.getElementById("lang-slidebar-wrapper");
    const menu = document.getElementById("lang-slidebar-menu");
    const trigger = document.getElementById("lang-trigger-btn");
    if (menu && menu.classList.contains("expanded")) {
      if (slidebarWrapper && !slidebarWrapper.contains(e.target)) {
        menu.classList.remove("expanded");
        if (trigger) {
          trigger.setAttribute("aria-expanded", "false");
          trigger.classList.remove("active-dropdown");
        }
      }
    }
  });
});


(() => {
  const track = document.getElementById('course-track');
  const cards = Array.from(track.children);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (cards.length < 2 || !CSS.supports('translate','1px')) return;
  const speed = 32; // CSS pixels per second
  let stride = 0, offset = 0, last = null, frame = 0, drag = null;
  let mouseOver = false;
  const wrap = x => ((x % cards.length) + cards.length) % cards.length;
  function paint() {
    if (!stride || reduced.matches) return;
    cards.forEach((card, i) => {
      // Wrap only in the gap beyond the visible edge.
      const slot = wrap(i + offset + 1) - 1;
      card.style.translate = ((slot - i) * stride) + 'px';
    });
  }
  function measure() {
    const width = cards[0].getBoundingClientRect().width;
    stride = width + parseFloat(getComputedStyle(track).columnGap);
    paint();
  }
  function tick(now) {
    if (last !== null && stride > 0) {
      offset = wrap(offset - Math.min(now - last, 64) * speed / (1000 * stride));
      paint();
    }
    last = now;
    frame = requestAnimationFrame(tick);
  }
  function resume() {
    cancelAnimationFrame(frame);
    last = null;
    if (!document.hidden && !reduced.matches && !drag && !mouseOver && !track.matches(':focus-visible') && !track.querySelector(':focus-visible'))
      frame = requestAnimationFrame(tick);
  }
  function setup() {
    track.classList.toggle('flowing', !reduced.matches);
    cards.forEach(card => card.style.removeProperty('translate'));
    track.scrollLeft = 0;
    measure();
    resume();
  }
  function hover(event) {
    if (event.pointerType !== 'mouse') return;
    mouseOver = event.type === 'pointerenter';
    resume();
  }
  track.addEventListener('pointerenter', hover);
  track.addEventListener('pointerleave', hover);
  track.addEventListener('pointerdown', e => {
    if (reduced.matches || e.target.closest('button') || !e.isPrimary || e.button !== 0) return;
    drag = {id:e.pointerId, x:e.clientX, start:offset};
    track.setPointerCapture(e.pointerId);
    resume();
  });
  track.addEventListener('pointermove', e => {
    if (!drag || drag.id !== e.pointerId || !stride) return;
    offset = wrap(drag.start + (e.clientX - drag.x) / stride);
    paint();
  });
  track.addEventListener('lostpointercapture', () => {drag = null; resume();});
  track.addEventListener('focusin', e => {
    if (reduced.matches) return;
    const index = cards.findIndex(card => card.contains(e.target));
    if (index >= 0 && e.target.matches(':focus-visible')) {
      offset = wrap(-index);
      paint();
    }
    resume();
  });
  track.addEventListener('focusout', () => queueMicrotask(resume));
  track.addEventListener('keydown', e => {
    if (reduced.matches || !['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    const step = e.key === 'ArrowRight' ? 1 : -1;
    const index = cards.findIndex(card => card.contains(e.target));
    if (index >= 0) cards[wrap(index + step)].querySelector('button').focus({preventScroll:true});
    else { offset = wrap(Math.round(offset) - step); paint(); }
  });
  document.addEventListener('visibilitychange', resume);
  reduced.addEventListener('change', setup);
  new ResizeObserver(measure).observe(track);
  setup();
})();

(() => {
  const grid = document.querySelector('.exam-grid');
  if (!grid) return;
  const cards = Array.from(grid.children);
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const total = cards.length;
  let first = 0, count = 1, timer, gesture, hovered = false, focused = false, onScreen = false;
  let effects = [];
  grid.classList.add('rotating');
  function display() {
    cards.forEach((card, i) => {
      const column = (i - first + total) % total;
      card.toggleAttribute('data-visible', column < count);
      card.style.gridColumn = column < count ? String(column + 1) : '1';
    });
  }
  function schedule() {
    clearTimeout(timer);
    if (onScreen && !document.hidden && !motion.matches && !hovered && !focused && !gesture && count < total)
      timer = setTimeout(() => step(1), 3000);
  }
  function reset() {
    effects.forEach(effect => effect.cancel());
    effects = [];
  }
  function step(direction) {
    reset();
    const outgoing = cards[(first + (direction > 0 ? 0 : count - 1)) % total];
    first = (first + direction + total) % total;
    display();
    if (!motion.matches && grid.animate) {
      outgoing.style.gridColumn = direction > 0 ? "1" : String(count);
      const shift = (grid.clientWidth + parseFloat(getComputedStyle(grid).columnGap)) / count;
      const incoming = direction > 0 ? count - 1 : 0;
      const duration = count === 1 ? 320 : 670;
      const animate = (card,frames) => effects.push(card.animate(frames,{duration,easing:'ease-in-out'}));
      animate(outgoing,[
        {visibility:'visible',opacity:1,transform:'scale(1)'},
        {visibility:'visible',opacity:0,transform:'scale(.96)',offset:.24},
        {visibility:'hidden',opacity:0}
      ]);
      for (let i=0; i<count; i++) {
        const card = cards[(first+i)%total];
        if (i === incoming) {
          animate(card,[
            {opacity:0,transform:'scale(.96)',transformOrigin:direction>0?'right center':'left center'},
            {opacity:0,transform:'scale(.96)',offset:count === 1 ? 0.28 : 0.74,transformOrigin:direction>0?'right center':'left center'},
            {opacity:1,transform:'scale(1)',transformOrigin:direction>0?'right center':'left center'}
          ]);
        } else {
          const from = 'translateX('+(direction*shift)+'px)';
          animate(card,[{transform:from},{transform:from,offset:.2},{transform:'translateX(0)',offset:.8},{transform:'translateX(0)'}]);
        }
      }
    }
    schedule();
  }
  function resize() {
    reset();
    count = Math.min(total,Number(getComputedStyle(grid).getPropertyValue('--shown')) || 1);
    display();
    schedule();
  }
  document.getElementById('exam-prev').addEventListener('click', () => step(-1));
  document.getElementById('exam-next').addEventListener('click', () => step(1));
  grid.addEventListener('pointerenter', e => { if(e.pointerType==='mouse'){hovered=true;schedule();} });
  grid.addEventListener('pointerleave', e => { if(e.pointerType==='mouse'){hovered=false;schedule();} });
  grid.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0) return;
    gesture = {id:e.pointerId,x:e.clientX,y:e.clientY};
    grid.setPointerCapture(e.pointerId);
    schedule();
  });
  function release(e) {
    if (!gesture || gesture.id!==e.pointerId) return;
    const dx=e.clientX-gesture.x, dy=e.clientY-gesture.y;
    gesture=null;
    if(e.type==='pointerup' && Math.abs(dx)>38 && Math.abs(dx)>Math.abs(dy)) step(dx<0?1:-1);
    else schedule();
  }
  ['pointerup','pointercancel','lostpointercapture'].forEach(type=>grid.addEventListener(type,release));
  grid.addEventListener('focus',()=>{focused=grid.matches(':focus-visible');schedule();});
  grid.addEventListener('blur',()=>{focused=false;schedule();});
  grid.addEventListener('keydown',e=>{
    if(!['ArrowRight','ArrowLeft'].includes(e.key)) return;
    e.preventDefault();
    focused=true;
    step(e.key==='ArrowRight'?1:-1);
  });
  document.addEventListener('visibilitychange',schedule);
  motion.addEventListener('change',resize);
  new IntersectionObserver(([entry])=>{onScreen=entry.isIntersecting;schedule();}).observe(grid);
  new ResizeObserver(resize).observe(grid);
  resize();
})();
