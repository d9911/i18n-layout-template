/**
 * Файл: utils.js
 * Назначение: Общие утилиты для повторного использования в проекте
 * Зависимости: нет
 */

/**
 * Утилиты для работы с DOM
 */
class DomUtils {
  /**
   * Создание элемента с атрибутами
   */
  static createElement(tagName, attributes = {}, textContent = '') {
    const element = document.createElement(tagName);

    // Устанавливаем атрибуты
    Object.entries(attributes).forEach(([key, value]) => {
      if (key === 'className') {
        element.className = value;
      } else if (key === 'textContent') {
        element.textContent = value;
      } else {
        element.setAttribute(key, value);
      }
    });

    // Устанавливаем текст
    if (textContent) {
      element.textContent = textContent;
    }

    return element;
  }

  /**
   * Добавление обработчиков событий
   */
  static addEventListeners(element, events) {
    Object.entries(events).forEach(([eventType, handler]) => {
      element.addEventListener(eventType, handler);
    });
  }

  /**
   * Удаление обработчиков событий
   */
  static removeEventListeners(element, events) {
    Object.entries(events).forEach(([eventType, handler]) => {
      element.removeEventListener(eventType, handler);
    });
  }

  /**
   * Проверка видимости элемента
   */
  static isElementVisible(element) {
    const rect = element.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  }

  /**
   * Плавная прокрутка к элементу
   */
  static scrollToElement(element, offset = 0) {
    const elementPosition = element.offsetTop - offset;
    window.scrollTo({
      top: elementPosition,
      behavior: 'smooth',
    });
  }

  /**
   * Получение элементов по data-атрибуту
   */
  static getElementsByDataAttribute(attributeName, value = null) {
    const selector = value ? `[data-${attributeName}="${value}"]` : `[data-${attributeName}]`;
    return document.querySelectorAll(selector);
  }
}

/**
 * Утилиты для работы с localStorage
 */
class StorageUtils {
  /**
   * Сохранение данных в localStorage
   */
  static saveData(key, data) {
    try {
      const serializedData = JSON.stringify(data);
      localStorage.setItem(key, serializedData);
      return true;
    } catch (error) {
      console.error('Failed to save data to localStorage:', error);
      return false;
    }
  }

  /**
   * Загрузка данных из localStorage
   */
  static loadData(key, defaultValue = null) {
    try {
      const serializedData = localStorage.getItem(key);
      if (serializedData === null) {
        return defaultValue;
      }
      return JSON.parse(serializedData);
    } catch (error) {
      console.error('Failed to load data from localStorage:', error);
      return defaultValue;
    }
  }

  /**
   * Удаление данных из localStorage
   */
  static removeData(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Failed to remove data from localStorage:', error);
      return false;
    }
  }

  /**
   * Очистка всех данных из localStorage
   */
  static clearAllData() {
    try {
      localStorage.clear();
      return true;
    } catch (error) {
      console.error('Failed to clear localStorage:', error);
      return false;
    }
  }
}

/**
 * Утилиты для работы с числами
 */
class NumberUtils {
  /**
   * Форматирование числа с разделителями
   */
  static formatNumber(number, locale = 'en-US') {
    return new Intl.NumberFormat(locale).format(number);
  }

  /**
   * Ограничение числа в диапазоне
   */
  static clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  /**
   * Проверка является ли число целым
   */
  static isInteger(value) {
    return Number.isInteger(Number(value));
  }

  /**
   * Округление до указанного количества знаков
   */
  static roundToDecimal(value, decimals = 2) {
    return Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
  }
}

/**
 * Утилиты для работы с текстом
 */
class TextUtils {
  /**
   * Подсчет символов в тексте
   */
  static countCharacters(text) {
    return text ? text.length : 0;
  }

  /**
   * Подсчет слов в тексте
   */
  static countWords(text) {
    if (!text || typeof text !== 'string') return 0;
    return text
      .trim()
      .split(/\s+/)
      .filter(word => word.length > 0).length;
  }

  /**
   * Подсчет строк в тексте
   */
  static countLines(text) {
    if (!text || typeof text !== 'string') return 0;
    return text.split('\n').length;
  }

  /**
   * Обрезка текста до указанной длины
   */
  static truncateText(text, maxLength, suffix = '...') {
    if (!text || text.length <= maxLength) return text;
    return text.substring(0, maxLength - suffix.length) + suffix;
  }

  /**
   * Удаление HTML тегов из текста
   */
  static stripHtmlTags(text) {
    if (!text) return '';
    return text.replace(/<[^>]*>/g, '');
  }

  /**
   * Экранирование HTML символов
   */
  static escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

/**
 * Утилиты для работы с датами
 */
class DateUtils {
  /**
   * Форматирование даты
   */
  static formatDate(date, locale = 'en-US', options = {}) {
    const defaultOptions = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    };
    return new Intl.DateTimeFormat(locale, { ...defaultOptions, ...options }).format(date);
  }

  /**
   * Получение относительного времени
   */
  static getRelativeTime(date) {
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);

    if (diffInSeconds < 60) return 'just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 86400)} days ago`;

    return this.formatDate(date);
  }
}

/**
 * Утилиты для работы с URL
 */
class UrlUtils {
  /**
   * Получение параметров URL
   */
  static getUrlParameters() {
    const params = new URLSearchParams(window.location.search);
    const result = {};
    for (const [key, value] of params) {
      result[key] = value;
    }
    return result;
  }

  /**
   * Установка параметра URL
   */
  static setUrlParameter(key, value) {
    const url = new URL(window.location);
    url.searchParams.set(key, value);
    window.history.replaceState({}, '', url);
  }

  /**
   * Удаление параметра URL
   */
  static removeUrlParameter(key) {
    const url = new URL(window.location);
    url.searchParams.delete(key);
    window.history.replaceState({}, '', url);
  }
}

/**
 * Утилиты для работы с событиями
 */
class EventUtils {
  /**
   * Создание и отправка кастомного события
   */
  static dispatchCustomEvent(eventName, detail = {}) {
    const event = new CustomEvent(eventName, { detail });
    document.dispatchEvent(event);
  }

  /**
   * Debounce функция
   */
  static debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  /**
   * Throttle функция
   */
  static throttle(func, limit) {
    let inThrottle;
    return function () {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => (inThrottle = false), limit);
      }
    };
  }
}

/**
 * Утилиты для работы с клавиатурой
 */
class KeyboardUtils {
  /**
   * Проверка нажатия клавиши
   */
  static isKeyPressed(event, key) {
    return event.key === key || event.code === key;
  }

  /**
   * Проверка комбинации клавиш
   */
  static isKeyCombination(event, keys) {
    const pressedKeys = [];
    if (event.ctrlKey) pressedKeys.push('Ctrl');
    if (event.shiftKey) pressedKeys.push('Shift');
    if (event.altKey) pressedKeys.push('Alt');
    if (event.metaKey) pressedKeys.push('Meta');
    pressedKeys.push(event.key);

    return keys.every(key => pressedKeys.includes(key));
  }
}

// Экспортируем все утилиты
window.DomUtils = DomUtils;
window.StorageUtils = StorageUtils;
window.NumberUtils = NumberUtils;
window.TextUtils = TextUtils;
window.DateUtils = DateUtils;
window.UrlUtils = UrlUtils;
window.EventUtils = EventUtils;
window.KeyboardUtils = KeyboardUtils;

// Экспорт для модулей
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    DomUtils,
    StorageUtils,
    NumberUtils,
    TextUtils,
    DateUtils,
    UrlUtils,
    EventUtils,
    KeyboardUtils,
  };
}
