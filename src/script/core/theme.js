/**
 * Файл: theme.js
 * Назначение: Управление переключением темы (light / dark / system) с сохранением в localStorage
 * Зависимости: variables.css, utils.js
 */

class ThemeManager {
  constructor() {
    this.currentTheme = 'dark';
    this.storageKey = 'theme';
    this.availableThemes = ['light', 'dark', 'system'];
    this.systemTheme = 'light';

    this.initialize();
  }

  /**
   * Инициализация системы тем
   */
  initialize() {
    // Получаем сохраненную тему из localStorage или используем темную тему по умолчанию
    const savedTheme = localStorage.getItem(this.storageKey);
    this.currentTheme = this.availableThemes.includes(savedTheme) ? savedTheme : 'dark';

    // Определяем системную тему
    this.detectSystemTheme();

    // Применяем тему
    this.applyCurrentTheme();

    // Обновляем кнопку переключения темы
    this.updateThemeToggleButton();

    // Слушаем изменения системной темы
    this.setupSystemThemeListener();

    console.log(`Theme system initialized with theme: ${this.currentTheme}`);
  }

  /**
   * Определение предпочитаемой темы пользователя
   * Приоритет: localStorage > системная тема > по умолчанию (dark)
   */
  detectUserTheme() {
    const savedTheme = localStorage.getItem(this.storageKey);
    if (this.availableThemes.includes(savedTheme)) {
      return savedTheme;
    }

    // Проверяем системную тему
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'system';
    }

    return 'dark';
  }

  /**
   * Определение системной темы
   */
  detectSystemTheme() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      this.systemTheme = 'dark';
    } else {
      this.systemTheme = 'light';
    }
  }

  /**
   * Установка текущей темы
   * @param {string} themeName - Название темы ('light', 'dark', 'system')
   */
  setTheme(themeName) {
    if (!this.availableThemes.includes(themeName)) {
      console.warn(`Theme ${themeName} is not supported`);
      return false;
    }

    this.currentTheme = themeName;

    // Применяем тему
    this.applyCurrentTheme();

    // Сохраняем в localStorage
    localStorage.setItem(this.storageKey, themeName);

    // Обновляем кнопку переключения темы
    this.updateThemeToggleButton();

    // Отправляем событие изменения темы
    this.dispatchThemeChangeEvent();

    console.log(`Theme changed to: ${themeName}`);
    return true;
  }

  /**
   * Применение текущей темы к документу
   */
  applyCurrentTheme() {
    let effectiveTheme = this.currentTheme;

    // Если выбрана системная тема, используем системную
    if (this.currentTheme === 'system') {
      effectiveTheme = this.systemTheme;
    }

    // Устанавливаем data-theme атрибут на html элемент
    document.documentElement.setAttribute('data-theme', effectiveTheme);

    // Обновляем meta theme-color для мобильных браузеров
    this.updateMetaThemeColor(effectiveTheme);
  }

  /**
   * Обновление meta theme-color для мобильных браузеров
   */
  updateMetaThemeColor(themeName) {
    let metaThemeColor = document.querySelector('meta[name="theme-color"]');

    if (!metaThemeColor) {
      metaThemeColor = document.createElement('meta');
      metaThemeColor.name = 'theme-color';
      document.head.appendChild(metaThemeColor);
    }

    // Устанавливаем соответствующий цвет в зависимости от темы
    const themeColors = {
      light: '#fbfbfb',
      dark: '#121212',
    };

    metaThemeColor.content = themeColors[themeName] || themeColors.light;
  }

  /**
   * Переключение между темами
   */
  toggleTheme() {
    const currentIndex = this.availableThemes.indexOf(this.currentTheme);
    const nextIndex = (currentIndex + 1) % this.availableThemes.length;
    const nextTheme = this.availableThemes[nextIndex];

    this.setTheme(nextTheme);
  }

  /**
   * Обновление кнопки переключения темы
   */
  updateThemeToggleButton() {
    const themeToggleButton = document.getElementById('theme-toggle');
    if (!themeToggleButton) return;

    const themeText = this.getThemeText(this.currentTheme);

    // Обновляем иконку в зависимости от текущей темы
    const themeIcon = themeToggleButton.querySelector('.theme-toggle__icon');
    if (themeIcon) {
      themeIcon.innerHTML = this.getThemeIcon(this.currentTheme);
    }

    const themeLabel = themeToggleButton.querySelector('.theme-toggle__label');
    if (themeLabel) {
      themeLabel.textContent = themeText.label;
    }

    themeToggleButton.dataset.themeValue = this.currentTheme;
    themeToggleButton.setAttribute('aria-label', `${themeText.label}. ${themeText.action}`);
    themeToggleButton.title = `${themeText.theme}: ${themeText.label}`;
  }

  /**
   * Получение иконки для темы
   */
  getThemeIcon(themeName) {
    const icons = {
      light:
        '<svg viewBox="0 0 24 24" focusable="false"><circle cx="12" cy="12" r="3.5"/><path d="M12 2v2.25M12 19.75V22M4.93 4.93l1.59 1.59M17.48 17.48l1.59 1.59M2 12h2.25M19.75 12H22M4.93 19.07l1.59-1.59M17.48 6.52l1.59-1.59"/></svg>',
      dark: '<svg viewBox="0 0 24 24" focusable="false"><path d="M20.4 15.2A8.5 8.5 0 0 1 8.8 3.6 8.5 8.5 0 1 0 20.4 15.2Z"/></svg>',
      system:
        '<svg viewBox="0 0 24 24" focusable="false"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
    };

    return icons[themeName] || icons.light;
  }

  /**
   * Получение локализованных подписей текущей темы
   */
  getThemeText(themeName) {
    const translations = {
      en: { theme: 'Theme', action: 'Switch theme', light: 'Light', dark: 'Dark', system: 'Auto' },
      es: { theme: 'Tema', action: 'Cambiar tema', light: 'Claro', dark: 'Oscuro', system: 'Auto' },
      ru: { theme: 'Тема', action: 'Переключить тему', light: 'Светлая', dark: 'Тёмная', system: 'Авто' },
    };
    const documentLanguage = document.documentElement.lang.split('-')[0];
    const language = Object.hasOwn(translations, documentLanguage) ? documentLanguage : 'en';
    const currentTranslations = translations[language];

    return {
      theme: currentTranslations.theme,
      action: currentTranslations.action,
      label: currentTranslations[themeName] || currentTranslations.light,
    };
  }

  /**
   * Настройка слушателя изменений системной темы
   */
  setupSystemThemeListener() {
    if (window.matchMedia) {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

      const handleSystemThemeChange = event => {
        this.systemTheme = event.matches ? 'dark' : 'light';

        // Если текущая тема - системная, применяем изменения
        if (this.currentTheme === 'system') {
          this.applyCurrentTheme();
          this.dispatchThemeChangeEvent();
        }
      };

      mediaQuery.addEventListener('change', handleSystemThemeChange);
    }
  }

  /**
   * Отправка события изменения темы
   */
  dispatchThemeChangeEvent() {
    const event = new CustomEvent('themeChanged', {
      detail: {
        theme: this.currentTheme,
        effectiveTheme: this.currentTheme === 'system' ? this.systemTheme : this.currentTheme,
        systemTheme: this.systemTheme,
      },
    });
    document.dispatchEvent(event);
  }

  /**
   * Получение текущей темы
   */
  getCurrentTheme() {
    return this.currentTheme;
  }

  /**
   * Получение эффективной темы (учитывая системную)
   */
  getEffectiveTheme() {
    return this.currentTheme === 'system' ? this.systemTheme : this.currentTheme;
  }

  /**
   * Получение списка доступных тем
   */
  getAvailableThemes() {
    return [...this.availableThemes];
  }

  /**
   * Проверка поддержки темы
   */
  isThemeSupported(themeName) {
    return this.availableThemes.includes(themeName);
  }

  /**
   * Проверка наличия пользовательских предпочтений
   */
  hasUserPreference() {
    return localStorage.getItem(this.storageKey) !== null;
  }

  /**
   * Очистка пользовательских предпочтений
   */
  clearUserPreference() {
    localStorage.removeItem(this.storageKey);
    this.currentTheme = 'light';
    this.applyCurrentTheme();
    this.updateThemeToggleButton();
  }

  /**
   * Обработчик изменения языка (для обновления меток)
   */
  onLanguageChange() {
    this.updateThemeToggleButton();
  }
}

// Создаем глобальный экземпляр
const themeManager = new ThemeManager();

// Экспортируем в глобальную область видимости
window.themeManager = themeManager;
window.ThemeManager = ThemeManager;

// Экспортируем для использования в других модулях
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    ThemeManager,
    themeManager,
  };
}
