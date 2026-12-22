/**
 * Файл: i18n.js
 * Назначение: Управление интернационализацией (i18n) - определение языка, загрузка переводов, обновление контента
 * Зависимости: variables.css, utils.js
 */

export class I18nManager {
  constructor() {
    this.currentLanguage = 'en';
    this.translations = {};
    this.supportedLanguages = ['en', 'es', 'ru'];
    this.storageKey = 'language';
    this.fallbackLanguage = 'en';

    this.initialize();
  }

  /**
   * Инициализация системы i18n
   */
  async initialize() {
    try {
      // Получаем сохраненный язык из localStorage или используем 'en' по умолчанию
      const savedLanguage = localStorage.getItem(this.storageKey) || 'en';
      this.currentLanguage = this.supportedLanguages.includes(savedLanguage) ? savedLanguage : 'en';

      // Загружаем переводы для всех поддерживаемых языков
      await this.loadAllTranslations();

      // Обновляем контент с текущим языком
      this.updateContent();

      // Обновляем селектор языка
      this.updateLanguageSelector();

      // Остальные модули узнают о сохранённом языке
      this.dispatchLanguageChangeEvent();

      console.log(`i18n initialized with language: ${this.currentLanguage}`);
    } catch (error) {
      console.error('Failed to initialize i18n system:', error);
      // Используем fallback язык если инициализация не удалась
      this.currentLanguage = this.fallbackLanguage;
      this.updateContent();
    }
  }

  /**
   * Определение предпочитаемого языка пользователя
   * Приоритет: localStorage > браузер > по умолчанию (en)
   */
  detectUserLanguage() {
    const savedLanguage = localStorage.getItem(this.storageKey) || 'en';
    if (this.supportedLanguages.includes(savedLanguage)) {
      return savedLanguage;
    }

    // Проверяем язык браузера
    const browserLanguage = navigator.language.split('-')[0];
    if (this.supportedLanguages.includes(browserLanguage)) {
      return browserLanguage;
    }

    return 'en';
  }

  /**
   * Загрузка переводов для всех поддерживаемых языков
   */
  async loadAllTranslations() {
    const loadPromises = this.supportedLanguages.map(lang => this.loadTranslationFile(lang));
    await Promise.all(loadPromises);
  }

  /**
   * Загрузка файла переводов для конкретного языка
   */
  async loadTranslationFile(languageCode) {
    try {
      const response = await fetch(new URL(`./locales/${languageCode}.json`, import.meta.url));
      if (!response.ok) {
        throw new Error(`Failed to load ${languageCode}.json: ${response.status}`);
      }

      const translations = await response.json();
      this.translations[languageCode] = translations;

      console.log(`Loaded translations for ${languageCode}`);
    } catch (error) {
      console.error(`Failed to load translations for ${languageCode}:`, error);

      // Предоставляем fallback переводы
      if (languageCode === this.fallbackLanguage) {
        this.translations[languageCode] = this.getFallbackTranslations();
      }
    }
  }

  /**
   * Получение fallback переводов (английский) в случае неудачи загрузки JSON
   */
  getFallbackTranslations() {
    return {
      page_title: 'Reusable Layout Template',
      site_title: 'Your Project',
      theme_toggle: 'Toggle Theme',
      welcome_title: 'Welcome to the Layout Template',
      welcome_description: 'This is a reusable layout template with internationalization, theming, and responsive design.',
      features_title: 'Features',
      features_description: 'Explore the key features of this template.',
      i18n_title: 'Internationalization',
      i18n_description: 'Support for multiple languages with easy translation management.',
      theme_title: 'Theme System',
      theme_description: 'Multiple themes with smooth transitions and user preferences.',
      responsive_title: 'Responsive Design',
      responsive_description: 'Fully responsive layout that works on all devices.',
      accessibility_title: 'Accessibility',
      accessibility_description: 'Built with accessibility in mind, following WCAG guidelines.',
      footer_copyright: '© 2025–{year} Your Project. All rights reserved.',
      footer_contact: 'Contact Us',
      footer_about: 'About',
      footer_privacy: 'Privacy Policy',
      footer_terms: 'Terms of Service',
      nav_home: 'Home',
      nav_features: 'Features',
      nav_about: 'About',
      nav_contact: 'Contact',
      language_select: 'Select Language',
      language_en: 'English',
      language_es: 'Español',
      language_ru: 'Русский',
    };
  }

  /**
   * Установка нового языка
   */
  async setLanguage(languageCode) {
    if (!this.supportedLanguages.includes(languageCode)) {
      console.warn(`Language ${languageCode} is not supported`);
      return false;
    }

    try {
      // Загружаем переводы если они еще не загружены
      if (!this.translations[languageCode]) {
        await this.loadTranslationFile(languageCode);
      }

      this.currentLanguage = languageCode;
      localStorage.setItem(this.storageKey, languageCode);

      // Обновляем контент
      this.updateContent();
      this.updateLanguageSelector();

      // Отправляем событие изменения языка
      this.dispatchLanguageChangeEvent();

      console.log(`Language changed to: ${languageCode}`);
      return true;
    } catch (error) {
      console.error(`Failed to set language to ${languageCode}:`, error);
      return false;
    }
  }

  /**
   * Обновление контента на странице
   */
  updateContent() {
    const translations = this.getCurrentTranslations();
    if (!translations) return;

    // Обновляем все элементы с data-i18n атрибутом
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(element => {
      const key = element.getAttribute('data-i18n');
      const translation = this.getTranslation(key);
      if (translation) {
        if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
          element.placeholder = translation;
        } else {
          element.textContent = translation;
        }
      }
    });

    // Язык страницы нужен программам чтения с экрана и подписи переключателя темы
    document.documentElement.lang = this.currentLanguage;

    // Обновляем заголовок страницы
    this.updatePageTitle();
  }

  /**
   * Обновление заголовка страницы
   */
  updatePageTitle() {
    const translations = this.getCurrentTranslations();
    if (translations && translations.page_title) {
      document.title = translations.page_title;
    }
  }

  /**
   * Обновление селектора языка
   */
  updateLanguageSelector() {
    const languageSelect = document.getElementById('language-select');
    if (languageSelect) {
      languageSelect.value = this.currentLanguage;
    }

    document.documentElement.lang = this.currentLanguage;

    const selectedOption = document.querySelector(`.language-menu__option[data-language="${this.currentLanguage}"]`);
    const menuButton = document.getElementById('language-menu-button');
    if (selectedOption && menuButton) {
      const flag = selectedOption.dataset.flag || '';
      const name = selectedOption.querySelector('span:nth-child(2)')?.textContent?.trim() || this.currentLanguage;
      menuButton.querySelector('.language-menu__flag').textContent = flag;
      menuButton.querySelector('.language-menu__label').textContent = name;
      menuButton.setAttribute('aria-label', `Interface language: ${name}`);

      document.querySelectorAll('.language-menu__option').forEach(option => {
        option.setAttribute('aria-checked', String(option === selectedOption));
      });
    }
  }

  /**
   * Получение перевода по ключу
   */
  getTranslation(key) {
    const translations = this.getCurrentTranslations();
    if (!translations) {
      console.warn(`No translations available for language: ${this.currentLanguage}`);
      return key;
    }

    const translation = translations[key];
    if (translation === undefined) {
      console.warn(`Translation key not found: ${key}`);
      return key;
    }

    // {year} is the current year, so the footer never gets out of date
    return typeof translation === 'string' ? translation.replace('{year}', new Date().getFullYear()) : translation;
  }

  /**
   * Получение текущих переводов
   */
  getCurrentTranslations() {
    return this.translations[this.currentLanguage] || this.translations[this.fallbackLanguage];
  }

  /**
   * Отправка события изменения языка
   */
  dispatchLanguageChangeEvent() {
    const event = new CustomEvent('languageChanged', {
      detail: {
        language: this.currentLanguage,
        translations: this.getCurrentTranslations(),
      },
    });
    document.dispatchEvent(event);
  }

  /**
   * Получение текущего языка
   */
  getCurrentLanguage() {
    return this.currentLanguage;
  }

  /**
   * Получение списка поддерживаемых языков
   */
  getSupportedLanguages() {
    return [...this.supportedLanguages];
  }

  /**
   * Проверка поддержки языка
   */
  isLanguageSupported(languageCode) {
    return this.supportedLanguages.includes(languageCode);
  }

  /**
   * Получение информации о языке
   */
  getLanguageInfo(languageCode) {
    const languageNames = {
      en: 'English',
      es: 'Español',
      ru: 'Русский',
    };

    return {
      code: languageCode,
      name: languageNames[languageCode] || languageCode,
      isSupported: this.isLanguageSupported(languageCode),
    };
  }
}

// Создаем глобальный экземпляр
export const i18nManager = new I18nManager();

// Экспортируем в глобальную область видимости
window.i18nManager = i18nManager;
window.I18nManager = I18nManager;
