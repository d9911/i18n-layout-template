/**
 * Main JavaScript file for i18n Layout Template
 * Initializes all systems and handles user interactions
 */

class LayoutTemplate {
  constructor() {
    this.i18nManager = null;
    this.themeManager = null;
    this.responsiveManager = null;
    this.isInitialized = false;

    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.init());
    } else {
      this.init();
    }
  }

  /**
   * Initialize the layout template
   */
  async init() {
    try {
      console.log('Initializing i18n Layout Template...');

      // Initialize managers
      await this.initializeManagers();

      // Set up event listeners
      this.setupEventListeners();

      // Set up cross-system communication
      this.setupCrossSystemCommunication();

      this.isInitialized = true;

      // Dispatch initialization complete event
      this.dispatchInitializationEvent();

      console.log('i18n Layout Template initialized successfully');
    } catch (error) {
      console.error('Failed to initialize i18n Layout Template:', error);
    }
  }

  /**
   * Initialize all manager systems
   */
  async initializeManagers() {
    // Use existing global instances
    this.i18nManager = window.i18nManager;
    this.themeManager = window.themeManager;
    this.responsiveManager = window.responsiveManager;

    // Wait for i18n to fully load
    await this.waitForI18nLoad();
  }

  /**
   * Wait for i18n system to fully load
   */
  async waitForI18nLoad() {
    return new Promise(resolve => {
      const startedAt = performance.now();
      const checkTranslations = () => {
        if (this.i18nManager.translations && Object.keys(this.i18nManager.translations).length > 0) {
          resolve();
          return;
        }

        if (performance.now() - startedAt >= 2000) {
          resolve();
          return;
        }

        setTimeout(checkTranslations, 25);
      };

      checkTranslations();
    });
  }

  /**
   * Set up event listeners for user interactions
   */
  setupEventListeners() {
    this.setupLanguageMenu();

    // Theme toggle button
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        this.themeManager.toggleTheme();
      });
    }

    // Handle external links
    this.setupExternalLinks();

    // Handle form submissions (if any)
    this.setupForms();

    // Handle keyboard navigation
    this.setupKeyboardNavigation();
  }

  /**
   * Connect the accessible language menu to the existing i18n manager.
   */
  setupLanguageMenu() {
    const languageControls = document.querySelector('.language-menu');
    const languageSelect = document.getElementById('language-select');
    const menuButton = document.getElementById('language-menu-button');
    const menuPanel = document.getElementById('language-menu-list');
    const menuOptions = [...document.querySelectorAll('.language-menu__option')];

    if (!languageControls || !languageSelect || !menuButton || !menuPanel || menuOptions.length === 0) return;

    const closeMenu = (restoreFocus = false) => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuPanel.hidden = true;
      if (restoreFocus) menuButton.focus();
    };

    const openMenu = () => {
      menuButton.setAttribute('aria-expanded', 'true');
      menuPanel.hidden = false;
      const selectedOption = menuOptions.find(option => option.getAttribute('aria-checked') === 'true');
      (selectedOption ?? menuOptions[0]).focus();
    };

    languageSelect.addEventListener('change', event => {
      this.i18nManager.setLanguage(event.target.value);
    });

    menuButton.addEventListener('click', () => {
      if (menuButton.getAttribute('aria-expanded') === 'true') {
        closeMenu();
      } else {
        openMenu();
      }
    });

    menuButton.addEventListener('keydown', event => {
      if (['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(event.key)) {
        event.preventDefault();
        openMenu();
        if (event.key === 'ArrowUp') menuOptions.at(-1)?.focus();
      }
    });

    menuOptions.forEach(option => {
      option.addEventListener('click', () => {
        languageSelect.value = option.dataset.language;
        languageSelect.dispatchEvent(new Event('change', { bubbles: true }));
        closeMenu(true);
      });
    });

    menuPanel.addEventListener('keydown', event => {
      const currentIndex = menuOptions.indexOf(document.activeElement);
      const navigationKeys = ['ArrowDown', 'ArrowUp', 'Home', 'End'];

      if (navigationKeys.includes(event.key)) {
        event.preventDefault();
        let nextIndex = currentIndex;
        if (event.key === 'ArrowDown') nextIndex = (currentIndex + 1) % menuOptions.length;
        if (event.key === 'ArrowUp') nextIndex = (currentIndex - 1 + menuOptions.length) % menuOptions.length;
        if (event.key === 'Home') nextIndex = 0;
        if (event.key === 'End') nextIndex = menuOptions.length - 1;
        menuOptions[nextIndex].focus();
      }

      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu(true);
      }

      if (event.key === 'Tab') closeMenu();
    });

    document.addEventListener('pointerdown', event => {
      if (!languageControls.contains(event.target)) closeMenu();
    });

    this.updateLanguageMenu(this.i18nManager.getCurrentLanguage());
  }

  /**
   * Keep the trigger and checked state synchronized with I18nManager.
   */
  updateLanguageMenu(language) {
    const menuButton = document.getElementById('language-menu-button');
    const selectedOption = document.querySelector(`.language-menu__option[data-language="${language}"]`);
    if (!menuButton || !selectedOption) return;

    const flag = selectedOption.dataset.flag ?? '';
    const name = selectedOption.querySelector('span:nth-child(2)')?.textContent?.trim() ?? language;
    menuButton.querySelector('.language-menu__flag').textContent = flag;
    menuButton.querySelector('.language-menu__label').textContent = name;
    menuButton.setAttribute('aria-label', `Interface language: ${name}`);

    document.querySelectorAll('.language-menu__option').forEach(option => {
      option.setAttribute('aria-checked', String(option === selectedOption));
    });
  }

  /**
   * Set up cross-system communication
   */
  setupCrossSystemCommunication() {
    // When language changes, update theme button text
    document.addEventListener('languageChanged', event => {
      this.themeManager.onLanguageChange();
      this.updateLanguageMenu(event.detail.language);
    });

    // When theme changes, you could update other components
    document.addEventListener('themeChanged', e => {
      console.log(`Theme changed to: ${e.detail.theme}`);
    });

    // When breakpoint changes, you could adjust layouts
    document.addEventListener('breakpointChanged', e => {
      console.log(`Breakpoint changed to: ${e.detail.breakpoint}`);
      this.handleBreakpointChange(e.detail);
    });

    // When orientation changes
    document.addEventListener('orientationChanged', e => {
      console.log(`Orientation changed to: ${e.detail.orientation}`);
    });
  }

  /**
   * Handle breakpoint changes
   */
  handleBreakpointChange(detail) {
    // You can add custom logic here for breakpoint-specific behavior
    // For example, adjusting navigation, content layout, etc.

    // Update body class for CSS targeting
    document.body.className = document.body.className.replace(/breakpoint-\w+/g, '').trim();
    document.body.classList.add(`breakpoint-${detail.breakpoint}`);

    // Add device type classes
    document.body.classList.toggle('is-mobile', detail.isMobile);
    document.body.classList.toggle('is-tablet', detail.isTablet);
    document.body.classList.toggle('is-desktop', detail.isDesktop);
  }

  /**
   * Set up external links to open in new tab
   */
  setupExternalLinks() {
    const externalLinks = document.querySelectorAll('a[href^="http"], a[href^="mailto:"]');

    externalLinks.forEach(link => {
      if (link.href.startsWith('mailto:')) {
        // mailto links don't need target="_blank"
        return;
      }

      // Check if it's an external link
      if (!link.href.includes(window.location.hostname)) {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';

        // Add visual indicator for external links
        link.classList.add('external-link');
      }
    });
  }

  /**
   * Set up form handling
   */
  setupForms() {
    const forms = document.querySelectorAll('form');

    forms.forEach(form => {
      form.addEventListener('submit', e => {
        // Add any form validation or processing here
        console.log('Form submitted:', form);
      });
    });
  }

  /**
   * Set up keyboard navigation
   */
  setupKeyboardNavigation() {
    // Add keyboard shortcuts
    document.addEventListener('keydown', e => {
      // Ctrl/Cmd + Shift + T to TogT
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'T') {
        e.preventDefault();
        this.themeManager.toggleTheme();
      }

      // Ctrl/Cmd + Shift + L to cycle languages
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'L') {
        e.preventDefault();
        this.cycleLanguage();
      }
    });

    // Improve focus visibility
    document.addEventListener('keydown', e => {
      if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
      }
    });

    document.addEventListener('mousedown', () => {
      document.body.classList.remove('keyboard-navigation');
    });
  }

  /**
   * Cycle through available languages
   */
  cycleLanguage() {
    const supportedLanguages = this.i18nManager.getSupportedLanguages();
    const currentLang = this.i18nManager.getCurrentLanguage();
    const currentIndex = supportedLanguages.indexOf(currentLang);
    const nextIndex = (currentIndex + 1) % supportedLanguages.length;
    const nextLang = supportedLanguages[nextIndex];

    this.i18nManager.setLanguage(nextLang);
  }

  /**
   * Dispatch initialization complete event
   */
  dispatchInitializationEvent() {
    const event = new CustomEvent('templateInitialized', {
      detail: {
        i18nManager: this.i18nManager,
        themeManager: this.themeManager,
        responsiveManager: this.responsiveManager,
        version: '1.0.0',
      },
    });

    document.dispatchEvent(event);
  }

  /**
   * Get template information
   */
  getInfo() {
    return {
      version: '1.0.0',
      initialized: this.isInitialized,
      currentLanguage: this.i18nManager?.getCurrentLanguage(),
      currentTheme: this.themeManager?.getCurrentTheme(),
      currentBreakpoint: this.responsiveManager?.getCurrentBreakpoint(),
      deviceInfo: this.responsiveManager?.getDeviceInfo(),
    };
  }

  /**
   * Public API methods
   */

  // Language methods
  setLanguage(lang) {
    return this.i18nManager?.setLanguage(lang);
  }

  getCurrentLanguage() {
    return this.i18nManager?.getCurrentLanguage();
  }

  getTranslation(key) {
    return this.i18nManager?.getTranslation(key);
  }

  // Theme methods
  setTheme(theme) {
    return this.themeManager?.setTheme(theme);
  }

  getCurrentTheme() {
    return this.themeManager?.getCurrentTheme();
  }

  toggleTheme() {
    return this.themeManager?.toggleTheme();
  }

  // Responsive methods
  getCurrentBreakpoint() {
    return this.responsiveManager?.getCurrentBreakpoint();
  }

  isMobile() {
    return this.responsiveManager?.isMobile();
  }

  isTablet() {
    return this.responsiveManager?.isTablet();
  }

  isDesktop() {
    return this.responsiveManager?.isDesktop();
  }
}

// Initialize the template
const layoutTemplate = new LayoutTemplate();

// Export for external use
window.layoutTemplate = layoutTemplate;
window.LayoutTemplate = LayoutTemplate;

// Also export individual managers for direct access
// (These are also available as window.i18nManager, etc.)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    LayoutTemplate,
    I18nManager,
    ThemeManager,
    ResponsiveManager,
  };
}
