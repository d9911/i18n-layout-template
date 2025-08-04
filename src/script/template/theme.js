/**
 * Theme Management System for Layout Template
 * Handles light/dark theme switching with system preference detection
 */

class ThemeManager {
    constructor() {
        this.currentTheme = 'light';
        this.storageKey = 'i18n-layout-template-theme';
        this.themes = ['light', 'dark'];
        this.systemPreferenceQuery = window.matchMedia('(prefers-color-scheme: dark)');
        
        this.init();
    }
    
    /**
     * Initialize the theme system
     */
    init() {
        // Detect initial theme
        this.currentTheme = this.detectTheme();
        
        // Apply the detected theme
        this.applyTheme(this.currentTheme);
        
        // Update theme toggle button
        this.updateThemeButton();
        
        // Listen for system preference changes
        this.systemPreferenceQuery.addEventListener('change', (e) => {
            // Only auto-switch if user hasn't manually set a preference
            const storedTheme = localStorage.getItem(this.storageKey);
            if (!storedTheme) {
                const newTheme = e.matches ? 'dark' : 'light';
                this.setTheme(newTheme, false); // Don't save to localStorage
            }
        });
        
        console.log(`Theme system initialized with theme: ${this.currentTheme}`);
    }
    
    /**
     * Detect the user's preferred theme
     * Priority: localStorage > system preference > default (light)
     */
    detectTheme() {
        // Check localStorage first
        const storedTheme = localStorage.getItem(this.storageKey);
        if (storedTheme && this.themes.includes(storedTheme)) {
            return storedTheme;
        }
        
        // Check system preference
        if (this.systemPreferenceQuery.matches) {
            return 'dark';
        }
        
        // Default to light theme
        return 'light';
    }
    
    /**
     * Set the current theme
     * @param {string} theme - The theme to set ('light' or 'dark')
     * @param {boolean} saveToStorage - Whether to save the preference to localStorage
     */
    setTheme(theme, saveToStorage = true) {
        if (!this.themes.includes(theme)) {
            console.warn(`Theme ${theme} is not supported`);
            return;
        }
        
        this.currentTheme = theme;
        
        // Apply the theme
        this.applyTheme(theme);
        
        // Save to localStorage if requested
        if (saveToStorage) {
            localStorage.setItem(this.storageKey, theme);
        }
        
        // Update theme toggle button
        this.updateThemeButton();
        
        // Dispatch theme change event
        this.dispatchThemeChangeEvent();
        
        console.log(`Theme changed to: ${theme}`);
    }
    
    /**
     * Apply the theme to the document
     */
    applyTheme(theme) {
        // Set data-theme attribute on html element
        document.documentElement.setAttribute('data-theme', theme);
        
        // Update meta theme-color for mobile browsers
        this.updateMetaThemeColor(theme);
    }
    
    /**
     * Update meta theme-color for mobile browsers
     */
    updateMetaThemeColor(theme) {
        let metaThemeColor = document.querySelector('meta[name="theme-color"]');
        
        if (!metaThemeColor) {
            metaThemeColor = document.createElement('meta');
            metaThemeColor.name = 'theme-color';
            document.head.appendChild(metaThemeColor);
        }
        
        // Set appropriate color based on theme
        const colors = {
            light: '#ffffff',
            dark: '#0f172a'
        };
        
        metaThemeColor.content = colors[theme] || colors.light;
    }
    
    /**
     * Toggle between light and dark themes
     */
    toggleTheme() {
        const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.setTheme(newTheme);
    }
    
    /**
     * Update the theme toggle button
     */
    updateThemeButton() {
        const button = document.getElementById('themeToggle');
        if (!button) {
            return;
        }
        
        // Get current translations if i18n is available
        const i18n = window.i18nManager;
        let lightThemeText = 'Light theme';
        let darkThemeText = 'Dark theme';
        
        if (i18n) {
            lightThemeText = i18n.getTranslation('light_theme') || lightThemeText;
            darkThemeText = i18n.getTranslation('dark_theme') || darkThemeText;
        }
        
        // Update button based on current theme
        if (this.currentTheme === 'dark') {
            button.textContent = '☀️';
            button.title = lightThemeText;
            button.setAttribute('aria-label', lightThemeText);
        } else {
            button.textContent = '🌙';
            button.title = darkThemeText;
            button.setAttribute('aria-label', darkThemeText);
        }
    }
    
    /**
     * Dispatch theme change event for other components to listen to
     */
    dispatchThemeChangeEvent() {
        const event = new CustomEvent('themeChanged', {
            detail: {
                theme: this.currentTheme,
                previousTheme: this.currentTheme === 'light' ? 'dark' : 'light'
            }
        });
        
        document.dispatchEvent(event);
    }
    
    /**
     * Get current theme
     */
    getCurrentTheme() {
        return this.currentTheme;
    }
    
    /**
     * Get available themes
     */
    getAvailableThemes() {
        return [...this.themes];
    }
    
    /**
     * Check if a theme is supported
     */
    isThemeSupported(theme) {
        return this.themes.includes(theme);
    }
    
    /**
     * Get system preference
     */
    getSystemPreference() {
        return this.systemPreferenceQuery.matches ? 'dark' : 'light';
    }
    
    /**
     * Check if user has manually set a theme preference
     */
    hasUserPreference() {
        return localStorage.getItem(this.storageKey) !== null;
    }
    
    /**
     * Clear user preference and use system preference
     */
    clearUserPreference() {
        localStorage.removeItem(this.storageKey);
        const systemTheme = this.getSystemPreference();
        this.setTheme(systemTheme, false);
    }
    
    /**
     * Listen for language changes to update button text
     */
    onLanguageChange() {
        this.updateThemeButton();
    }
}

// Export for use in other modules
window.ThemeManager = ThemeManager;