/**
 * i18n.js - Lekki przełącznik języka PL / EN dla statycznych stron koła.
 *
 * Zasada działania
 * ----------------
 * - Teksty statyczne w HTML są pisane po polsku (język źródłowy). Elementy do
 *   tłumaczenia oznaczamy atrybutem ``data-i18n="klucz"`` (podmieniany jest
 *   ``innerHTML``) albo ``data-i18n-attr="title:klucz;alt:klucz2"`` (atrybuty).
 * - Przy starcie moduł zapamiętuje oryginalną polską treść tych elementów,
 *   więc słownik polski dla HTML-a nie musi być duplikowany w kodzie.
 * - Teksty generowane w JavaScripcie pobiera się funkcją ``I18n.t(klucz, parametry)``;
 *   ich obie wersje (PL i EN) rejestruje się przez ``I18n.register()``.
 * - Zmiana języka wysyła zdarzenie ``i18n:change`` na ``document``, aby aplikacja
 *   mogła przerysować dynamiczne fragmenty (tabele, wykresy, komunikaty).
 * - Wybór języka zapamiętywany jest w ``localStorage``.
 *
 * Skrypt musi być wczytany jako zwykły (nie-modułowy) ``<script>`` na końcu
 * ``<body>``, przed ikonami Lucide i KaTeX-em, aby zapamiętać surowy HTML.
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'skn_bc_lang';
  const SUPPORTED_LANGS = ['pl', 'en'];
  const DEFAULT_LANG = 'pl';
  const LOCALES = { pl: 'pl-PL', en: 'en-GB' };

  const dictionaries = { pl: {}, en: {} };
  let currentLang = DEFAULT_LANG;

  /**
   * Dodaje tłumaczenia do słowników.
   *
   * @param {{pl?: Object<string, string>, en?: Object<string, string>}} translations
   *   Obiekt z mapami ``klucz -> tekst`` dla poszczególnych języków.
   */
  function register(translations) {
    for (const lang of SUPPORTED_LANGS) {
      if (translations[lang]) Object.assign(dictionaries[lang], translations[lang]);
    }
  }

  /**
   * Rozbija wartość ``data-i18n-attr`` na pary ``[atrybut, klucz]``.
   *
   * @param {string} spec Np. ``"title:header.link;alt:header.logo"``.
   * @returns {Array<[string, string]>} Lista par atrybut-klucz.
   */
  function parseAttrSpec(spec) {
    return spec
      .split(';')
      .map((part) => part.split(':').map((s) => s.trim()))
      .filter((pair) => pair.length === 2 && pair[0] && pair[1]);
  }

  /** Zapamiętuje polskie teksty źródłowe z HTML-a jako słownik PL. */
  function captureSourceTexts() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (!(key in dictionaries.pl)) dictionaries.pl[key] = el.innerHTML;
    });
    document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      for (const [attr, key] of parseAttrSpec(el.dataset.i18nAttr)) {
        if (!(key in dictionaries.pl)) dictionaries.pl[key] = el.getAttribute(attr) || '';
      }
    });
    if (!('meta.title' in dictionaries.pl)) dictionaries.pl['meta.title'] = document.title;
  }

  /**
   * Zwraca tekst dla bieżącego języka.
   *
   * @param {string} key Klucz tłumaczenia.
   * @param {Object<string, string|number>} [params] Wartości wstawiane w miejsce ``{nazwa}``.
   * @returns {string} Przetłumaczony tekst; gdy brak tłumaczenia - wersja polska,
   *   a gdy i jej brak - sam klucz (z ostrzeżeniem w konsoli).
   */
  function t(key, params) {
    let text = dictionaries[currentLang][key];
    if (text === undefined) text = dictionaries[DEFAULT_LANG][key];
    if (text === undefined) {
      console.warn(`[i18n] Brak tłumaczenia dla klucza: ${key}`);
      return key;
    }
    if (params) {
      text = text.replace(/\{(\w+)\}/g, (match, name) => (name in params ? String(params[name]) : match));
    }
    return text;
  }

  /** Podmienia wszystkie oznaczone teksty i atrybuty na bieżący język. */
  function applyStaticTexts() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.innerHTML = t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      for (const [attr, key] of parseAttrSpec(el.dataset.i18nAttr)) {
        el.setAttribute(attr, t(key));
      }
    });
    document.title = t('meta.title');
    document.documentElement.lang = currentLang;
  }

  /** Zaznacza aktywny przycisk w przełączniku ``[data-lang]``. */
  function updateSwitchButtons() {
    document.querySelectorAll('[data-lang]').forEach((btn) => {
      const isActive = btn.dataset.lang === currentLang;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
  }

  /** Odczytuje zapisany język (lub zwraca domyślny). */
  function readSavedLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return SUPPORTED_LANGS.includes(saved) ? saved : DEFAULT_LANG;
    } catch (e) {
      return DEFAULT_LANG;
    }
  }

  /**
   * Ustawia język strony.
   *
   * @param {string} lang ``'pl'`` lub ``'en'``; inne wartości są ignorowane.
   */
  function setLang(lang) {
    if (!SUPPORTED_LANGS.includes(lang) || lang === currentLang) return;
    currentLang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      console.warn('[i18n] Nie udało się zapisać języka:', e);
    }
    applyStaticTexts();
    updateSwitchButtons();
    // Podmieniony HTML zawiera surowe znaczniki <i data-lucide>, więc odtwarzamy ikony.
    if (window.lucide) window.lucide.createIcons();
    document.dispatchEvent(new CustomEvent('i18n:change', { detail: { lang } }));
  }

  /**
   * Uruchamia moduł: zapamiętuje teksty źródłowe, podpina przyciski
   * przełącznika i stosuje zapisany wcześniej język.
   */
  function init() {
    captureSourceTexts();
    document.querySelectorAll('[data-lang]').forEach((btn) => {
      btn.addEventListener('click', () => setLang(btn.dataset.lang));
    });
    currentLang = readSavedLang();
    if (currentLang !== DEFAULT_LANG) applyStaticTexts();
    updateSwitchButtons();
  }

  window.I18n = {
    register,
    t,
    init,
    setLang,
    getLang: () => currentLang,
    /** @returns {string} Ustawienia regionalne do formatowania liczb, np. ``'pl-PL'``. */
    getLocale: () => LOCALES[currentLang],
  };
})();
