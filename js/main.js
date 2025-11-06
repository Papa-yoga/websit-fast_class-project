// =============================================
// 🚀 FAST CLASS CARS - Advanced System
// =============================================

class FastClassCars {
    constructor() {
        this.currentUser = null;
        this.carsData = [];
        this.comparedCars = new Set();
        this.init();
    }

    // Initialize the system
    async init() {
        console.log('🚀 FAST CLASS CARS - Advanced System Ready');
        
        await this.setupPerformance();
        this.setupEventListeners();
        await this.loadEssentialData();
        this.setupAnalytics();
        
        // Hide loading screen
        setTimeout(() => {
            this.hideLoadingScreen();
        }, 800);
    }

    // Performance optimization
    async setupPerformance() {
        // Lazy loading for images
        this.setupLazyLoading();
        
        // Resource hints for faster loading
        this.setupResourceHints();
        
        // Core Web Vitals optimization
        this.optimizeCoreWebVitals();
    }

    // Event listeners setup
    setupEventListeners() {
        this.setupMobileMenu();
        this.setupSmoothScrolling();
        this.setupFormHandlers();
        this.setupIntersectionObserver();
        this.setupServiceWorker();
    }

    // Load essential data
    async loadEssentialData() {
        await this.loadSavedLogo();
        await this.initializeCarsData();
        this.loadUserPreferences();
    }

    // =============================================
    // 🎯 PERFORMANCE SYSTEM
    // =============================================

    setupLazyLoading() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.removeAttribute('data-src');
                        }
                        imageObserver.unobserve(img);
                    }
                });
            });

            document.querySelectorAll('img[data-src]').forEach(img => {
                imageObserver.observe(img);
            });
        }
    }

    setupResourceHints() {
        const resources = [
            'https://fonts.googleapis.com',
            'https://fonts.gstatic.com',
            'https://cdnjs.cloudflare.com',
            'https://images.unsplash.com'
        ];

        resources.forEach(url => {
            const link = document.createElement('link');
            link.rel = 'preconnect';
            link.href = url;
            link.crossOrigin = 'true';
            document.head.appendChild(link);
        });
    }

    optimizeCoreWebVitals() {
        // Prevent layout shift
        this.preventLayoutShift();
        
        // Optimize input responsiveness
        this.deferNonCriticalScripts();
    }

    preventLayoutShift() {
        const images = document.querySelectorAll('img:not([width]):not([height])');
        images.forEach(img => {
            const width = img.offsetWidth || 300;
            const height = img.offsetHeight || 200;
            img.setAttribute('width', width);
            img.setAttribute('height', height);
        });
    }

    deferNonCriticalScripts() {
        document.querySelectorAll('script[data-delay]').forEach(script => {
            script.setAttribute('defer', '');
        });
    }

    // =============================================
    // 💬 NOTIFICATION SYSTEM
    // =============================================

    showNotification(message, type = 'info', duration = 5000) {
        this.injectNotificationStyles();

        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        
        const icons = {
            success: '✅',
            error: '❌', 
            warning: '⚠️',
            info: '💡'
        };

        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-icon">${icons[type] || '💡'}</span>
                <span class="notification-message">${message}</span>
                <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                    &times;
                </button>
            </div>
        `;

        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => notification.classList.add('show'), 100);

        // Auto remove
        if (duration > 0) {
            setTimeout(() => this.removeNotification(notification), duration);
        }

        return notification;
    }

    removeNotification(notification) {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 300);
    }

    injectNotificationStyles() {
        if (document.getElementById('notification-styles')) return;

        const styles = `
            .notification {
                position: fixed;
                top: 20px;
                left: 20px;
                background: white;
                border-radius: 10px;
                box-shadow: 0 10px 30px rgba(0,0,0,0.3);
                z-index: 10000;
                transform: translateX(-100%);
                transition: transform 0.3s ease;
                max-width: 400px;
                border-right: 4px solid var(--gold);
            }
            
            .notification.show {
                transform: translateX(0);
            }
            
            .notification-content {
                padding: 1rem;
                display: flex;
                align-items: center;
                gap: 0.5rem;
            }
            
            .notification-close {
                background: none;
                border: none;
                font-size: 1.2rem;
                cursor: pointer;
                margin-right: auto;
            }
            
            .notification-success { border-right-color: #28a745; }
            .notification-error { border-right-color: #dc3545; }
            .notification-warning { border-right-color: #ffc107; }
            .notification-info { border-right-color: var(--gold); }
        `;

        const styleElement = document.createElement('style');
        styleElement.id = 'notification-styles';
        styleElement.textContent = styles;
        document.head.appendChild(styleElement);
    }

    // =============================================
    // 📱 MOBILE & UX SYSTEM
    // =============================================

    setupMobileMenu() {
        const menuIcon = document.getElementById('menu-icon');
        const navbar = document.querySelector('.navbar');

        if (menuIcon && navbar) {
            menuIcon.addEventListener('click', () => {
                const isVisible = navbar.style.display === 'flex';
                navbar.style.display = isVisible ? 'none' : 'flex';
                
                // Animate menu icon
                menuIcon.classList.toggle('active');
            });

            // Close menu when clicking on links
            navbar.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    navbar.style.display = 'none';
                    menuIcon.classList.remove('active');
                });
            });
        }
    }

    setupSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });

                    // Update URL without page reload
                    history.pushState(null, null, anchor.getAttribute('href'));
                }
            });
        });
    }

    setupIntersectionObserver() {
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-in');
                    }
                });
            }, { threshold: 0.1 });

            document.querySelectorAll('.animate-on-scroll').forEach(el => {
                observer.observe(el);
            });
        }
    }

    // =============================================
    // 📊 CARS MANAGEMENT SYSTEM
    // =============================================

    async initializeCarsData() {
        try {
            const savedData = localStorage.getItem('fastClassCarsData');
            
            if (!savedData) {
                // Default cars data
                this.carsData = [
                    {
                        id: 1,
                        model: "Mercedes G-Class",
                        brand: "Mercedes",
                        year: 2024,
                        price: 45000,
                        monthly: 850,
                        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                        features: ["4x4", "Automatic", "Leather Seats", "Sunroof"],
                        fuelType: "Petrol",
                        engine: "4.0L V8"
                    },
                    {
                        id: 2,
                        model: "Nissan Altima",
                        brand: "Nissan",
                        year: 2022,
                        price: 12000,
                        monthly: 230,
                        image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                        features: ["CVT", "Bluetooth", "Backup Camera"],
                        fuelType: "Petrol",
                        engine: "2.5L I4"
                    }
                ];
                await this.saveCarsData();
            } else {
                this.carsData = JSON.parse(savedData);
            }
            
            this.renderCars();
            this.setupFilters();
            
        } catch (error) {
            console.error('Error loading cars data:', error);
            this.showNotification('Error loading cars data', 'error');
        }
    }

    renderCars(filteredCars = null) {
        const container = document.getElementById('carsContainer');
        if (!container) return;

        const carsToShow = filteredCars || this.carsData;

        if (carsToShow.length === 0) {
            container.innerHTML = '<p class="no-results">No cars match your criteria</p>';
            return;
        }

        container.innerHTML = carsToShow.map(car => `
            <div class="service-box" data-car-id="${car.id}">
                <div class="compare-checkbox">
                    <input type="checkbox" id="compare-${car.id}" 
                           onchange="app.toggleCarComparison(${car.id})">
                </div>
                <div class="box-img">
                    <img src="${car.image}" alt="${car.model}" 
                         data-src="${car.image}" class="lazy-image">
                </div>
                <div class="box-content">
                    <p>${car.year}</p>
                    <h3>${car.brand} ${car.model}</h3>
                    <div class="car-features">
                        ${car.features ? car.features.slice(0, 2).map(feature => 
                            `<span class="feature-tag">${feature}</span>`
                        ).join('') : ''}
                    </div>
                    <h2>${car.price.toLocaleString()} OMR | ${car.monthly.toLocaleString()} OMR <span>/month</span></h2>
                    <div class="car-actions">
                        <button class="btn btn-primary" onclick="app.showCarDetails(${car.id})">
                            View Details
                        </button>
                        <button class="btn btn-outline" onclick="app.scheduleTestDrive(${car.id})">
                            Test Drive
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        // Initialize lazy loading for new images
        this.setupLazyLoading();
    }

    // =============================================
    // 🎫 FORM HANDLING SYSTEM
    // =============================================

    setupFormHandlers() {
        // Newsletter subscription
        const newsletterForm = document.querySelector('.newsletter-form');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleNewsletterSubscription();
            });
        }

        // Test drive booking
        const bookingForm = document.getElementById('bookingForm');
        if (bookingForm) {
            bookingForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleTestDriveBooking();
            });
        }
    }

    async handleNewsletterSubscription() {
        const emailInput = document.querySelector('#newsletterEmail');
        if (!emailInput) return;

        const email = emailInput.value.trim();

        if (!this.validateEmail(email)) {
            this.showNotification('Please enter a valid email address', 'error');
            return;
        }

        // Simulate API call
        this.showNotification('Subscribing to newsletter...', 'info');
        
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        this.showNotification('Successfully subscribed to newsletter!', 'success');
        emailInput.value = '';

        // Track subscription
        this.trackEvent('newsletter_subscription');
    }

    async handleTestDriveBooking() {
        const formData = {
            name: document.getElementById('bookingName')?.value,
            phone: document.getElementById('bookingPhone')?.value,
            email: document.getElementById('bookingEmail')?.value,
            carId: document.getElementById('bookingCar')?.value,
            date: document.getElementById('bookingDate')?.value
        };

        // Validation
        if (!formData.name || !formData.phone || !formData.email || !formData.carId || !formData.date) {
            this.showNotification('Please fill all required fields', 'error');
            return;
        }

        this.showNotification('Scheduling your test drive...', 'info');
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        this.showNotification('Test drive scheduled successfully! We will contact you soon.', 'success');
        this.closeModal('bookingModal');
        
        // Track booking
        this.trackEvent('test_drive_booking', { carId: formData.carId });
    }

    // =============================================
    // 🔧 UTILITY FUNCTIONS
    // =============================================

    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loading');
        if (loadingScreen) {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 300);
        }
    }

    async loadSavedLogo() {
        const savedLogo = localStorage.getItem('siteLogo');
        const logoElement = document.getElementById('siteLogo');
        
        if (savedLogo && logoElement) {
            logoElement.src = savedLogo;
        }
    }

    loadUserPreferences() {
        // Load user preferences from localStorage
        const preferences = localStorage.getItem('userPreferences');
        if (preferences) {
            this.userPreferences = JSON.parse(preferences);
        }
    }

    setupServiceWorker() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw.js')
                .then(registration => {
                    console.log('Service Worker registered:', registration);
                })
                .catch(error => {
                    console.log('Service Worker registration failed:', error);
                });
        }
    }

    setupAnalytics() {
        // Basic analytics tracking
        this.trackEvent('page_view');
        
        // Track user interactions
        document.addEventListener('click', (e) => {
            const target = e.target;
            if (target.classList.contains('btn') || target.tagName === 'A') {
                this.trackEvent('user_click', {
                    element: target.textContent.trim(),
                    href: target.href
                });
            }
        });
    }

    trackEvent(eventName, properties = {}) {
        // Simple analytics tracking
        console.log('Event:', eventName, properties);
        
        // Here you can integrate with Google Analytics, etc.
        if (typeof gtag !== 'undefined') {
            gtag('event', eventName, properties);
        }
    }

    // =============================================
    // 🚗 CAR-SPECIFIC METHODS
    // =============================================

    toggleCarComparison(carId) {
        const checkbox = document.getElementById(`compare-${carId}`);
        
        if (checkbox.checked) {
            if (this.comparedCars.size >= 3) {
                checkbox.checked = false;
                this.showNotification('You can compare up to 3 cars maximum', 'warning');
                return;
            }
            this.comparedCars.add(carId);
        } else {
            this.comparedCars.delete(carId);
        }
        
        this.updateComparisonUI();
    }

    updateComparisonUI() {
        const compareSection = document.getElementById('compareActions');
        if (compareSection) {
            if (this.comparedCars.size > 0) {
                compareSection.style.display = 'flex';
                document.getElementById('selectedCount').textContent = this.comparedCars.size;
            } else {
                compareSection.style.display = 'none';
            }
        }
    }

    showCarDetails(carId) {
        const car = this.carsData.find(c => c.id === carId);
        if (car) {
            this.showNotification(`Showing details for ${car.brand} ${car.model}`, 'info');
            // In full version, this would open a detailed modal
        }
    }

    scheduleTestDrive(carId) {
        const car = this.carsData.find(c => c.id === carId);
        if (car) {
            this.showNotification(`Scheduling test drive for ${car.brand} ${car.model}`, 'info');
            // In full version, this would open booking modal
        }
    }

    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'none';
        }
    }

    async saveCarsData() {
        try {
            localStorage.setItem('fastClassCarsData', JSON.stringify(this.carsData));
        } catch (error) {
            console.error('Error saving cars data:', error);
            this.showNotification('Error saving data', 'error');
        }
    }

    setupFilters() {
        // Filter setup would go here
        console.log('Filters setup completed');
    }
}

// Initialize the application
const app = new FastClassCars();

// Make app globally available for HTML onclick handlers
window.app = app;

// Export for module usage (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FastClassCars;
}
