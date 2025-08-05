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
        // Initialize i18n system first (other systems may depend on it)
        this.i18nManager = new I18nManager();
        window.i18nManager = this.i18nManager;
        
        // Initialize theme system
        this.themeManager = new ThemeManager();
        window.themeManager = this.themeManager;
        
        // Initialize responsive system
        this.responsiveManager = new ResponsiveManager();
        window.responsiveManager = this.responsiveManager;
        
        // Wait for i18n to fully load
        await this.waitForI18nLoad();
    }
    
    /**
     * Wait for i18n system to fully load
     */
    async waitForI18nLoad() {
        return new Promise((resolve) => {
            // If already loaded, resolve immediately
            if (this.i18nManager.translations && 
                Object.keys(this.i18nManager.translations).length > 0) {
                resolve();
                return;
            }
            
            // Listen for language change event (indicates i18n is loaded)
            const handleLanguageLoad = () => {
                document.removeEventListener('languageChanged', handleLanguageLoad);
                resolve();
            };
            
            document.addEventListener('languageChanged', handleLanguageLoad);
            
            // Fallback timeout
            setTimeout(resolve, 2000);
        });
    }
    
    /**
     * Set up event listeners for user interactions
     */
    setupEventListeners() {
        // Language selector
        const languageSelect = document.getElementById('languageSelect');
        if (languageSelect) {
            languageSelect.addEventListener('change', (e) => {
                const lang = e.target.value;
                this.i18nManager.setLanguage(lang);
                localStorage.setItem('language', lang);
            });
        }
        
        // Theme toggle button
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                this.themeManager.toggleTheme();
            });
            
            // Add keyboard support
            themeToggle.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.themeManager.toggleTheme();
                }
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
     * Set up cross-system communication
     */
    setupCrossSystemCommunication() {
        // When language changes, update theme button text
        document.addEventListener('languageChanged', () => {
            this.themeManager.onLanguageChange();
        });
        
        // When theme changes, you could update other components
        document.addEventListener('themeChanged', (e) => {
            console.log(`Theme changed to: ${e.detail.theme}`);
        });
        
        // When breakpoint changes, you could adjust layouts
        document.addEventListener('breakpointChanged', (e) => {
            console.log(`Breakpoint changed to: ${e.detail.breakpoint}`);
            this.handleBreakpointChange(e.detail);
        });
        
        // When orientation changes
        document.addEventListener('orientationChanged', (e) => {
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
        document.body.className = document.body.className
            .replace(/breakpoint-\w+/g, '')
            .trim();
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
            form.addEventListener('submit', (e) => {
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
        document.addEventListener('keydown', (e) => {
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
        document.addEventListener('keydown', (e) => {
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
                version: '1.0.0'
            }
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
            deviceInfo: this.responsiveManager?.getDeviceInfo()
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
        ResponsiveManager
    };
}