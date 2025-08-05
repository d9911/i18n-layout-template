/**
 * Simple initialization script for theme and language
 * Demonstrates the simplified localStorage approach
 */

document.addEventListener('DOMContentLoaded', () => {
    // Theme initialization
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        const iconSpan = themeToggle?.querySelector('.theme-icon');
        if (iconSpan) {
            iconSpan.textContent = '☀️';
        }
    } else {
        const iconSpan = themeToggle?.querySelector('.theme-icon');
        if (iconSpan) {
            iconSpan.textContent = '🌙';
        }
    }
    
    // Theme toggle functionality
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            const iconSpan = themeToggle.querySelector('.theme-icon');
            if (iconSpan) {
                iconSpan.textContent = newTheme === 'dark' ? '☀️' : '🌙';
            }
            
            localStorage.setItem('theme', newTheme);
        });
    }

    // Language initialization
    const languageSwitcher = document.getElementById('languageSelect');
    const savedLanguage = localStorage.getItem('language') || 'en';
    
    if (languageSwitcher) {
        languageSwitcher.value = savedLanguage;
        document.documentElement.lang = savedLanguage;
        
        // Update content if i18n is available
        if (window.i18nManager) {
            window.i18nManager.setLanguage(savedLanguage);
        }
    }
    
    // Language change functionality
    if (languageSwitcher) {
        languageSwitcher.addEventListener('change', (e) => {
            const lang = e.target.value;
            document.documentElement.lang = lang;
            localStorage.setItem('language', lang);
            
            // Update content if i18n is available
            if (window.i18nManager) {
                window.i18nManager.setLanguage(lang);
            }
        });
    }
}); 