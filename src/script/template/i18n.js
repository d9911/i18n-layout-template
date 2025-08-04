/**
 * Internationalization (i18n) System for Layout Template
 * Handles language detection, loading, and content updates
 */

class I18nManager {
    constructor() {
        this.currentLang = 'en';
        this.translations = {};
        this.supportedLanguages = ['en', 'es', 'ru'];
        this.storageKey = 'i18n-layout-template-language';
        this.fallbackLang = 'en';
        
        this.init();
    }
    
    /**
     * Initialize the i18n system
     */
    async init() {
        try {
            // Detect initial language
            this.currentLang = this.detectLanguage();
            
            // Load translations for all supported languages
            await this.loadAllTranslations();
            
            // Update content with current language
            this.updateContent();
            
            // Update language selector
            this.updateLanguageSelect();
            
            console.log(`i18n initialized with language: ${this.currentLang}`);
        } catch (error) {
            console.error('Failed to initialize i18n system:', error);
            // Use fallback language if initialization fails
            this.currentLang = this.fallbackLang;
            this.updateContent();
        }
    }
    
    /**
     * Detect the user's preferred language
     * Priority: localStorage > browser language > fallback
     */
    detectLanguage() {
        // Check localStorage first
        const storedLang = localStorage.getItem(this.storageKey);
        if (storedLang && this.supportedLanguages.includes(storedLang)) {
            return storedLang;
        }
        
        // Check browser language
        const browserLang = navigator.language.split('-')[0];
        if (this.supportedLanguages.includes(browserLang)) {
            return browserLang;
        }
        
        // Fallback to default language
        return this.fallbackLang;
    }
    
    /**
     * Load translations for all supported languages
     */
    async loadAllTranslations() {
        const loadPromises = this.supportedLanguages.map(lang => 
            this.loadTranslation(lang)
        );
        
        await Promise.all(loadPromises);
    }
    
    /**
     * Load translation file for a specific language
     */
    async loadTranslation(lang) {
        try {
            const response = await fetch(`src/i18n/${lang}.json`);
            if (!response.ok) {
                throw new Error(`Failed to load ${lang}.json: ${response.status}`);
            }
            
            const translations = await response.json();
            this.translations[lang] = translations;
            
            console.log(`Loaded translations for ${lang}`);
        } catch (error) {
            console.error(`Failed to load translations for ${lang}:`, error);
            
            // Provide fallback translations
            if (lang === this.fallbackLang) {
                this.translations[lang] = this.getFallbackTranslations();
            }
        }
    }
    
    /**
     * Get fallback translations (English) in case JSON loading fails
     */
    getFallbackTranslations() {
        return {
            page_title: "Reusable Layout Template",
            site_title: "Your Project",
            theme_toggle: "Toggle theme",
            welcome_title: "Welcome to the Layout Template",
            welcome_description: "This is a reusable layout template with internationalization, theming, and responsive design.",
            feature_i18n: "Internationalization",
            feature_i18n_desc: "Support for multiple languages with JSON-based translations.",
            feature_theme: "Theme System",
            feature_theme_desc: "Light and dark themes with system preference detection.",
            feature_responsive: "Responsive Design",
            feature_responsive_desc: "Adaptive layout for all screen sizes and devices.",
            footer_about: "About This Project",
            footer_description: "A reusable HTML/CSS/JS layout template with internationalization and theming capabilities.",
            footer_author: "Author",
            footer_built_by: "Built by Kilo Code",
            footer_contact: "Contact",
            footer_links: "Links",
            footer_reviews: "Reviews",
            footer_history: "Project History",
            footer_docs: "Documentation",
            footer_copyright: "© 2024 i18n Layout Template. All rights reserved.",
            light_theme: "Light theme",
            dark_theme: "Dark theme"
        };
    }
    
    /**
     * Set the current language and update content
     */
    async setLanguage(lang) {
        if (!this.supportedLanguages.includes(lang)) {
            console.warn(`Language ${lang} is not supported`);
            return;
        }
        
        this.currentLang = lang;
        
        // Save to localStorage
        localStorage.setItem(this.storageKey, lang);
        
        // Update content
        this.updateContent();
        this.updateLanguageSelect();
        
        // Update page title
        this.updatePageTitle();
        
        // Dispatch language change event
        this.dispatchLanguageChangeEvent();
        
        console.log(`Language changed to: ${lang}`);
    }
    
    /**
     * Update all content with current language translations
     */
    updateContent() {
        const currentTranslations = this.translations[this.currentLang] || this.translations[this.fallbackLang] || {};
        
        // Update elements with data-i18n attribute
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = this.getTranslation(key);
            
            if (translation) {
                element.textContent = translation;
            } else {
                console.warn(`No translation found for key: ${key} in language: ${this.currentLang}`);
            }
        });
        
        // Update placeholders
        const placeholderElements = document.querySelectorAll('[data-i18n-placeholder]');
        placeholderElements.forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            const translation = this.getTranslation(key);
            
            if (translation) {
                element.placeholder = translation;
            }
        });
        
        // Update titles
        const titleElements = document.querySelectorAll('[data-i18n-title]');
        titleElements.forEach(element => {
            const key = element.getAttribute('data-i18n-title');
            const translation = this.getTranslation(key);
            
            if (translation) {
                element.title = translation;
            }
        });
    }
    
    /**
     * Update the page title
     */
    updatePageTitle() {
        const pageTitle = this.getTranslation('page_title');
        if (pageTitle) {
            document.title = pageTitle;
        }
    }
    
    /**
     * Update the language selector to reflect current language
     */
    updateLanguageSelect() {
        const select = document.getElementById('languageSelect');
        if (select) {
            select.value = this.currentLang;
        }
    }
    
    /**
     * Get translation for a specific key
     */
    getTranslation(key) {
        const currentTranslations = this.translations[this.currentLang];
        
        if (currentTranslations && currentTranslations[key]) {
            return currentTranslations[key];
        }
        
        // Fallback to default language
        const fallbackTranslations = this.translations[this.fallbackLang];
        if (fallbackTranslations && fallbackTranslations[key]) {
            return fallbackTranslations[key];
        }
        
        return null;
    }
    
    /**
     * Get all translations for current language
     */
    getCurrentTranslations() {
        return this.translations[this.currentLang] || this.translations[this.fallbackLang] || {};
    }
    
    /**
     * Dispatch language change event for other components to listen to
     */
    dispatchLanguageChangeEvent() {
        const event = new CustomEvent('languageChanged', {
            detail: {
                language: this.currentLang,
                translations: this.getCurrentTranslations()
            }
        });
        
        document.dispatchEvent(event);
    }
    
    /**
     * Get current language
     */
    getCurrentLanguage() {
        return this.currentLang;
    }
    
    /**
     * Get supported languages
     */
    getSupportedLanguages() {
        return [...this.supportedLanguages];
    }
    
    /**
     * Check if a language is supported
     */
    isLanguageSupported(lang) {
        return this.supportedLanguages.includes(lang);
    }
}

// Export for use in other modules
window.I18nManager = I18nManager;