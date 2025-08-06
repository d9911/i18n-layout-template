/**
 * Файл: theme.js
 * Назначение: Управление переключением темы (light / dark / system) с сохранением в localStorage
 * Зависимости: variables.css, utils.js
 */

class ThemeManager {
  constructor() {
    this.currentTheme = 'light';
    this.storageKey = 'theme';
    this.availableThemes = ['light', 'dark', 'system'];
    this.systemTheme = 'light';

    this.initialize();
  }

  /**
   * Инициализация системы тем
   */
  initialize() {
    // Получаем сохраненную тему из localStorage или используем 'light' по умолчанию
    const savedTheme = localStorage.getItem(this.storageKey);
    this.currentTheme = this.availableThemes.includes(savedTheme) ? savedTheme : 'light';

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
   * Приоритет: localStorage > системная тема > по умолчанию (light)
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

    return 'light';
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
      light: '#ffffff',
      dark: '#0f172a',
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

    // Обновляем иконку в зависимости от текущей темы
    const themeIcon = themeToggleButton.querySelector('.theme-toggle__icon');
    if (themeIcon) {
      themeIcon.innerHTML = this.getThemeIcon(this.currentTheme);
    }

    // Обновляем aria-label для доступности
    const themeLabel = this.getThemeLabel(this.currentTheme);
    themeToggleButton.setAttribute('aria-label', themeLabel);
  }

  /**
   * Получение иконки для темы
   */
  getThemeIcon(themeName) {
    const icons = {
      light:
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>',
      dark: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
      system:
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
    };

    return icons[themeName] || icons.light;
  }

  /**
   * Получение метки для темы
   */
  getThemeLabel(themeName) {
    const labels = {
      light: 'Switch to dark theme',
      dark: 'Switch to system theme',
      system: 'Switch to light theme',
    };

    return labels[themeName] || 'Toggle theme';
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
