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

  container.innerHTML = teachersToDisplay.map((teacher) => {
    const initials = teacher.name
      .replace(/^(Д-р|Dr\.?)\s+/i, "")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(part => part.charAt(0).toUpperCase())
      .join("");

    // Only local photos are shown (put real photos in assets/ and reference them in translations.js)
    const hasPhoto = typeof teacher.photo === "string" && teacher.photo.startsWith("assets/");
    const photoHtml = hasPhoto
      ? `<img src="${escapeHtml(teacher.photo)}" alt="${escapeHtml(teacher.name)}" loading="lazy" />`
      : `<span class="photo-initials" aria-hidden="true">${escapeHtml(initials)}</span>`;

    const certsHtml = teacher.certificates.map((cert, certIdx) => `
      <button type="button" class="cert" onclick="openTeacherCertificate(${teacher.id}, ${certIdx})" title="${escapeHtml(t.teachersCertHint)}">${escapeHtml(cert.badge)}</button>
    `).join("");

    return `
      <li class="teacher">
        <div class="teacher-photo">${photoHtml}</div>
        <h3 class="teacher-name">${escapeHtml(teacher.name)}</h3>
        <p class="teacher-subject"><mark>${escapeHtml(teacher.badgeText)}</mark></p>
        <p class="teacher-bio">${escapeHtml(teacher.bio)}</p>
        <div class="certs" aria-label="${escapeHtml(t.teachersCertHeader)}">${certsHtml}</div>
        <button type="button" class="text-link teacher-enroll" onclick="openTeacherEnroll(${teacher.id})">${escapeHtml(t.teachersCardBtn)}</button>
      </li>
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

  // Language menu options (desktop and mobile)
  document.querySelectorAll("[data-slide-btn], [data-mob-slide-btn]").forEach(btn => {
    const btnLang = btn.getAttribute("data-slide-btn") || btn.getAttribute("data-mob-slide-btn");
    const isActive = btnLang === lang;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-current", isActive ? "true" : "false");
    const checkEl = btn.querySelector(".desk-check, .mob-check");
    if (checkEl) checkEl.classList.toggle("hidden", !isActive);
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

// --- THEME SWITCHER (LIGHT / DARK) WITH SYSTEM THEME AUTO-DETECTION ---
function getPreferredTheme() {
  const saved = safeGet("stanford_theme");
  if (saved === "dark" || saved === "light") return saved;
  // Automatically detect theme based on system preference
  if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    return "dark";
  }
  return "light";
}

function applyTheme(theme, save = false) {
  const isDark = theme === "dark";
  if (isDark) {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
  if (save) {
    safeSet("stanford_theme", theme);
  }
  updateThemeIcons(isDark);
}

function toggleTheme() {
  const isCurrentlyDark = document.documentElement.classList.contains("dark");
  applyTheme(isCurrentlyDark ? "light" : "dark", true);
}

function updateThemeIcons(isDark) {
  const sunSvg = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>`;
  const moonSvg = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.4 15.4A8.5 8.5 0 0 1 8.6 3.6a8.5 8.5 0 1 0 11.8 11.8z" /></svg>`;

  const t = (window.translations && window.translations[currentLang]) || window.translations.ru;
  const label = isDark ? t.themeLight : t.themeDark;
  const icon = isDark ? sunSvg : moonSvg;
  const desktopBtn = document.getElementById("theme-toggle-btn");
  const mobileBtn = document.getElementById("mobile-theme-toggle-btn");

  if (desktopBtn) {
    desktopBtn.innerHTML = icon;
    desktopBtn.setAttribute("title", label);
    desktopBtn.setAttribute("aria-label", label);
  }

  if (mobileBtn) {
    mobileBtn.innerHTML = `<span>${escapeHtml(label)}</span>${icon}`;
    mobileBtn.setAttribute("aria-label", label);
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
  openEnrollModal(teacher.subject, `${t.teachersCardBtn}: ${teacher.name}`);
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

// --- WORK RESULT / STUDENT CERTIFICATE LIGHTBOX ---
function openResultLightbox(studentName, title, score, institution, examType, note) {
  const modal = document.getElementById("result-modal");
  if (!modal) return;

  document.getElementById("res-modal-student").textContent = studentName;
  document.getElementById("res-modal-title").textContent = title;
  document.getElementById("res-modal-score").textContent = score;
  document.getElementById("res-modal-inst").textContent = institution;
  document.getElementById("res-modal-type").textContent = examType;
  document.getElementById("res-modal-note").textContent = note;

  modal.classList.add("active");
  document.body.classList.add("overflow-hidden");
}

function closeResultModal() {
  const modal = document.getElementById("result-modal");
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
  toast.classList.add("show");

  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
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

// --- COURSE TABS (notebook dividers) ---
function selectCourseTab(slug, focus = false) {
  const tabs = document.querySelectorAll(".course-tab");
  tabs.forEach(tab => {
    const isActive = tab.id === `tab-${slug}`;
    tab.setAttribute("aria-selected", isActive ? "true" : "false");
    tab.tabIndex = isActive ? 0 : -1;
    const panel = document.getElementById(tab.getAttribute("aria-controls"));
    if (panel) panel.hidden = !isActive;
    if (isActive && focus) tab.focus();
  });
}

function setupCourseTabs() {
  const tabs = Array.from(document.querySelectorAll(".course-tab"));
  if (!tabs.length) return;
  const slugOf = tab => tab.id.replace("tab-", "");

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => selectCourseTab(slugOf(tab)));
    tab.addEventListener("keydown", (e) => {
      let next = null;
      if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
      if (e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === "Home") next = tabs[0];
      if (e.key === "End") next = tabs[tabs.length - 1];
      if (next) {
        e.preventDefault();
        selectCourseTab(slugOf(next), true);
      }
    });
  });

  // Subject tabs in the hero open the matching course
  document.querySelectorAll("[data-course-tab]").forEach(link => {
    link.addEventListener("click", () => selectCourseTab(link.getAttribute("data-course-tab")));
  });
}

// --- PROGRESS GRAPH: draw the line once when it scrolls into view ---
function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function setupProgressDraw() {
  const chart = document.querySelector(".progress-chart");
  if (!chart || prefersReducedMotion() || !("IntersectionObserver" in window)) return;
  chart.classList.add("will-draw");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        chart.classList.add("is-drawing");
        observer.disconnect();
      }
    });
  }, { threshold: 0.45 });
  observer.observe(chart);
}

// --- PAPER PLANE: a sent form flies away from its submit button ---
function flyPaperPlane(fromEl) {
  if (!fromEl || prefersReducedMotion()) return;
  const rect = fromEl.getBoundingClientRect();
  const plane = document.createElement("div");
  plane.className = "paper-plane";
  plane.setAttribute("aria-hidden", "true");
  plane.style.left = `${rect.left + rect.width / 2}px`;
  plane.style.top = `${rect.top + rect.height / 2}px`;
  plane.innerHTML = `<svg viewBox="0 0 64 64"><path d="M4 30 60 6 44 56 30 38Z" /><path d="M60 6 30 38 26 52 36 42" /></svg>`;
  document.body.appendChild(plane);
  plane.addEventListener("animationend", () => plane.remove());
}

// --- EXPOSE GLOBALS FOR INLINE ONCLICK HANDLERS ---
window.renderTeachers = renderTeachers;
window.loadMoreTeachers = loadMoreTeachers;
window.openCertificateDetail = openCertificateDetail;
window.openTeacherCertificate = openTeacherCertificate;
window.openTeacherEnroll = openTeacherEnroll;
window.closeCertificateModal = closeCertificateModal;
window.openResultLightbox = openResultLightbox;
window.closeResultModal = closeResultModal;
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
  // 1. Initialize Theme from storage or system preference
  const currentTheme = getPreferredTheme();
  applyTheme(currentTheme, false);

  // System Theme Listener (updates dynamically if user hasn't explicitly set a custom theme in storage)
  if (window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
      if (!safeGet("stanford_theme")) {
        applyTheme(e.matches ? "dark" : "light", false);
      }
    });
  }

  // 2. Initialize Language from storage or device system language (default to eng if not ru or uz)
  const initialLang = detectDefaultLanguage();
  setLanguage(initialLang);

  // Course tabs and progress graph
  setupCourseTabs();
  setupProgressDraw();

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

  // 6. ScrollSpy - Active Navigation Link
  const navLinks = document.querySelectorAll("#desktop-nav a");
  const sections = ["hero", "about", "courses", "teachers", "alumni", "parents", "contacts"];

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
      link.classList.toggle("is-active", href === currentSection);
    });
  }

  window.addEventListener("scroll", updateScrollSpy, { passive: true });
  updateScrollSpy();

  // 7. Modal Backdrop click & Escape key listeners
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeEnrollModal();
      closeCertificateModal();
      closeResultModal();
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
    document.getElementById("cert-modal"),
    document.getElementById("result-modal")
  ];

  modals.forEach(m => {
    if (m) {
      m.addEventListener("click", (e) => {
        if (e.target === m) {
          closeEnrollModal();
          closeCertificateModal();
          closeResultModal();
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
        <span class="spinner" aria-hidden="true"></span>
        ${escapeHtml(t.formSubmitting)}
      `;

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        flyPaperPlane(submitBtn);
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
        <span class="spinner" aria-hidden="true"></span>
        ${escapeHtml(t.formSubmitting)}
      `;

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        flyPaperPlane(submitBtn);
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
