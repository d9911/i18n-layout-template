/**
 * Responsive Utilities for Layout Template
 * Handles responsive behavior and breakpoint detection
 */

class ResponsiveManager {
    constructor() {
        this.breakpoints = {
            'mobile-small': 375,
            'mobile-large': 414,
            'tablet': 768,
            'desktop': 1024,
            'desktop-large': 1280,
            'desktop-xl': 1536
        };
        
        this.currentBreakpoint = null;
        this.mediaQueries = {};
        this.callbacks = {};
        
        this.init();
    }
    
    /**
     * Initialize the responsive system
     */
    init() {
        // Create media queries for each breakpoint
        this.createMediaQueries();
        
        // Detect initial breakpoint
        this.detectBreakpoint();
        
        // Listen for window resize
        window.addEventListener('resize', this.debounce(() => {
            this.detectBreakpoint();
        }, 250));
        
        // Listen for orientation change
        window.addEventListener('orientationchange', () => {
            // Small delay to ensure dimensions are updated
            setTimeout(() => {
                this.detectBreakpoint();
                this.handleOrientationChange();
            }, 100);
        });
        
        console.log(`Responsive system initialized. Current breakpoint: ${this.currentBreakpoint}`);
    }
    
    /**
     * Create media queries for breakpoint detection
     */
    createMediaQueries() {
        // Create media queries for each breakpoint
        Object.entries(this.breakpoints).forEach(([name, width]) => {
            this.mediaQueries[name] = window.matchMedia(`(min-width: ${width}px)`);
            
            // Listen for changes
            this.mediaQueries[name].addEventListener('change', () => {
                this.detectBreakpoint();
            });
        });
        
        // Additional useful media queries
        this.mediaQueries.landscape = window.matchMedia('(orientation: landscape)');
        this.mediaQueries.portrait = window.matchMedia('(orientation: portrait)');
        this.mediaQueries.touch = window.matchMedia('(hover: none) and (pointer: coarse)');
        this.mediaQueries.hover = window.matchMedia('(hover: hover) and (pointer: fine)');
        this.mediaQueries.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        this.mediaQueries.highContrast = window.matchMedia('(prefers-contrast: high)');
        this.mediaQueries.darkMode = window.matchMedia('(prefers-color-scheme: dark)');
    }
    
    /**
     * Detect current breakpoint based on window width
     */
    detectBreakpoint() {
        const width = window.innerWidth;
        let newBreakpoint = 'mobile-small';
        
        // Find the largest breakpoint that matches
        Object.entries(this.breakpoints)
            .sort(([,a], [,b]) => b - a) // Sort by width descending
            .forEach(([name, breakpointWidth]) => {
                if (width >= breakpointWidth) {
                    newBreakpoint = name;
                    return;
                }
            });
        
        // If breakpoint changed, trigger callbacks
        if (newBreakpoint !== this.currentBreakpoint) {
            const previousBreakpoint = this.currentBreakpoint;
            this.currentBreakpoint = newBreakpoint;
            
            this.dispatchBreakpointChangeEvent(newBreakpoint, previousBreakpoint);
            this.executeBreakpointCallbacks(newBreakpoint, previousBreakpoint);
        }
    }
    
    /**
     * Handle orientation change
     */
    handleOrientationChange() {
        const orientation = this.getOrientation();
        
        // Dispatch orientation change event
        const event = new CustomEvent('orientationChanged', {
            detail: {
                orientation: orientation,
                width: window.innerWidth,
                height: window.innerHeight
            }
        });
        
        document.dispatchEvent(event);
        
        console.log(`Orientation changed to: ${orientation}`);
    }
    
    /**
     * Dispatch breakpoint change event
     */
    dispatchBreakpointChangeEvent(newBreakpoint, previousBreakpoint) {
        const event = new CustomEvent('breakpointChanged', {
            detail: {
                breakpoint: newBreakpoint,
                previousBreakpoint: previousBreakpoint,
                width: window.innerWidth,
                height: window.innerHeight,
                isMobile: this.isMobile(),
                isTablet: this.isTablet(),
                isDesktop: this.isDesktop()
            }
        });
        
        document.dispatchEvent(event);
        
        console.log(`Breakpoint changed from ${previousBreakpoint} to ${newBreakpoint}`);
    }
    
    /**
     * Execute registered callbacks for breakpoint changes
     */
    executeBreakpointCallbacks(newBreakpoint, previousBreakpoint) {
        if (this.callbacks[newBreakpoint]) {
            this.callbacks[newBreakpoint].forEach(callback => {
                try {
                    callback(newBreakpoint, previousBreakpoint);
                } catch (error) {
                    console.error('Error executing breakpoint callback:', error);
                }
            });
        }
    }
    
    /**
     * Register a callback for a specific breakpoint
     */
    onBreakpoint(breakpoint, callback) {
        if (!this.callbacks[breakpoint]) {
            this.callbacks[breakpoint] = [];
        }
        
        this.callbacks[breakpoint].push(callback);
        
        // If we're already at this breakpoint, execute immediately
        if (this.currentBreakpoint === breakpoint) {
            callback(breakpoint, null);
        }
    }
    
    /**
     * Get current breakpoint
     */
    getCurrentBreakpoint() {
        return this.currentBreakpoint;
    }
    
    /**
     * Check if current breakpoint matches
     */
    isBreakpoint(breakpoint) {
        return this.currentBreakpoint === breakpoint;
    }
    
    /**
     * Check if we're on mobile
     */
    isMobile() {
        return ['mobile-small', 'mobile-large'].includes(this.currentBreakpoint);
    }
    
    /**
     * Check if we're on tablet
     */
    isTablet() {
        return this.currentBreakpoint === 'tablet';
    }
    
    /**
     * Check if we're on desktop
     */
    isDesktop() {
        return ['desktop', 'desktop-large', 'desktop-xl'].includes(this.currentBreakpoint);
    }
    
    /**
     * Get current orientation
     */
    getOrientation() {
        return window.innerHeight > window.innerWidth ? 'portrait' : 'landscape';
    }
    
    /**
     * Check if device supports touch
     */
    isTouchDevice() {
        return this.mediaQueries.touch?.matches || false;
    }
    
    /**
     * Check if device supports hover
     */
    isHoverDevice() {
        return this.mediaQueries.hover?.matches || false;
    }
    
    /**
     * Check if user prefers reduced motion
     */
    prefersReducedMotion() {
        return this.mediaQueries.reducedMotion?.matches || false;
    }
    
    /**
     * Check if user prefers high contrast
     */
    prefersHighContrast() {
        return this.mediaQueries.highContrast?.matches || false;
    }
    
    /**
     * Check if system prefers dark mode
     */
    prefersDarkMode() {
        return this.mediaQueries.darkMode?.matches || false;
    }
    
    /**
     * Get viewport dimensions
     */
    getViewportDimensions() {
        return {
            width: window.innerWidth,
            height: window.innerHeight,
            ratio: window.innerWidth / window.innerHeight
        };
    }
    
    /**
     * Check if viewport is in landscape mode
     */
    isLandscape() {
        return this.mediaQueries.landscape?.matches || false;
    }
    
    /**
     * Check if viewport is in portrait mode
     */
    isPortrait() {
        return this.mediaQueries.portrait?.matches || false;
    }
    
    /**
     * Debounce utility function
     */
    debounce(func, wait) {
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
     * Get device information
     */
    getDeviceInfo() {
        return {
            breakpoint: this.currentBreakpoint,
            viewport: this.getViewportDimensions(),
            orientation: this.getOrientation(),
            isMobile: this.isMobile(),
            isTablet: this.isTablet(),
            isDesktop: this.isDesktop(),
            isTouchDevice: this.isTouchDevice(),
            isHoverDevice: this.isHoverDevice(),
            prefersReducedMotion: this.prefersReducedMotion(),
            prefersHighContrast: this.prefersHighContrast(),
            prefersDarkMode: this.prefersDarkMode()
        };
    }
}

// Export for use in other modules
window.ResponsiveManager = ResponsiveManager;