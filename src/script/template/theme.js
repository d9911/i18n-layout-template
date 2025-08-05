/**
 * Theme Management System for Layout Template
 * Handles light/dark theme switching with localStorage persistence
 */

class ThemeManager {
    constructor() {
        this.currentTheme = 'light';
        this.storageKey = 'theme';
        this.themes = ['light', 'dark'];
        
        this.init();
    }
    
    /**
     * Initialize the theme system
     */
    init() {
        // Get saved theme from localStorage or default to light
        const savedTheme = localStorage.getItem(this.storageKey);
        this.currentTheme = savedTheme === 'dark' ? 'dark' : 'light';
        
        // Apply the theme
        this.applyTheme(this.currentTheme);
        
        // Update theme toggle button
        this.updateThemeButton();
        
        console.log(`Theme system initialized with theme: ${this.currentTheme}`);
    }
    
    /**
     * Detect the user's preferred theme
     * Priority: localStorage > default (light)
     */
    detectTheme() {
        const savedTheme = localStorage.getItem(this.storageKey);
        return savedTheme === 'dark' ? 'dark' : 'light';
    }
    
    /**
     * Set the current theme
     * @param {string} theme - The theme to set ('light' or 'dark')
     */
    setTheme(theme) {
        if (!this.themes.includes(theme)) {
            console.warn(`Theme ${theme} is not supported`);
            return;
        }
        
        this.currentTheme = theme;
        
        // Apply the theme
        this.applyTheme(theme);
        
        // Save to localStorage
        localStorage.setItem(this.storageKey, theme);
        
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
        
        // Find the theme icon span
        let iconSpan = button.querySelector('.theme-icon');
        if (!iconSpan) {
            // Create icon span if it doesn't exist
            iconSpan = document.createElement('span');
            iconSpan.className = 'theme-icon';
            button.appendChild(iconSpan);
        }
        
        // Update button based on current theme
        if (this.currentTheme === 'dark') {
            iconSpan.textContent = '☀️';
            button.title = lightThemeText;
            button.setAttribute('aria-label', lightThemeText);
        } else {
            iconSpan.textContent = '🌙';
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
     * Check if user has manually set a theme preference
     */
    hasUserPreference() {
        return localStorage.getItem(this.storageKey) !== null;
    }
    
    /**
     * Clear user preference
     */
    clearUserPreference() {
        localStorage.removeItem(this.storageKey);
        this.setTheme('light');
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