// نظام إدارة السيارات والطلبات
const CarsSystem = {
    // بيانات السيارات الافتراضية
    cars: [
        {
            id: 1,
            brand: "toyota",
            brandName: "تويوتا",
            model: "كامري 2024",
            year: 2024,
            type: "sedan",
            price: 25000,
            image: "🚗",
            specs: {
                engine: "2.5L 4-cylinder",
                transmission: "أوتوماتيك",
                fuel: "بنزين",
                seats: 5,
                fuelCapacity: "60 لتر",
                mileage: "0 كم",
                origin: "خليجي - الإمارات",
                accident: "لا",
                warranty: "3 سنوات"
            },
            rating: 4.5,
            featured: true
        },
        {
            id: 2,
            brand: "mercedes",
            brandName: "مرسيدس",
            model: "G-Class G63",
            year: 2024,
            type: "suv",
            price: 120000,
            image: "🚙",
            specs: {
                engine: "4.0L V8 Biturbo",
                transmission: "أوتوماتيك 9-سرعات",
                fuel: "بنزين",
                seats: 5,
                fuelCapacity: "100 لتر",
                mileage: "0 كم",
                origin: "وارد ألمانيا",
                accident: "لا",
                warranty: "4 سنوات"
            },
            rating: 4.8,
            featured: true
        },
        {
            id: 3,
            brand: "tesla",
            brandName: "تسلا",
            model: "Model S",
            year: 2024,
            type: "electric",
            price: 80000,
            image: "⚡",
            specs: {
                engine: "كهربائي مزدوج",
                transmission: "أوتوماتيك",
                fuel: "كهرباء",
                seats: 5,
                range: "650 كم",
                mileage: "0 كم",
                origin: "وارد أمريكا",
                accident: "لا",
                warranty: "8 سنوات"
            },
            rating: 4.7,
            featured: true
        },
        {
            id: 4,
            brand: "lamborghini",
            brandName: "لامبورغيني",
            model: "Aventador",
            year: 2023,
            type: "sports",
            price: 350000,
            image: "🏎️",
            specs: {
                engine: "6.5L V12",
                transmission: "أوتوماتيك 7-سرعات",
                fuel: "بنزين",
                seats: 2,
                fuelCapacity: "85 لتر",
                mileage: "500 كم",
                origin: "وارد إيطاليا",
                accident: "لا",
                warranty: "3 سنوات"
            },
            rating: 4.9,
            featured: true
        },
        {
            id: 5,
            brand: "hyundai",
            brandName: "هيونداي",
            model: "توسان 2024",
            year: 2024,
            type: "suv",
            price: 28000,
            image: "🚘",
            specs: {
                engine: "2.5L 4-cylinder",
                transmission: "أوتوماتيك",
                fuel: "بنزين",
                seats: 7,
                fuelCapacity: "62 لتر",
                mileage: "0 كم",
                origin: "خليجي - السعودية",
                accident: "لا",
                warranty: "5 سنوات"
            },
            rating: 4.3,
            featured: false
        },
        {
            id: 6,
            brand: "nissan",
            brandName: "نيسان",
            model: "باترول 2024",
            year: 2024,
            type: "suv",
            price: 45000,
            image: "🚙",
            specs: {
                engine: "5.6L V8",
                transmission: "أوتوماتيك 7-سرعات",
                fuel: "بنزين",
                seats: 8,
                fuelCapacity: "140 لتر",
                mileage: "0 كم",
                origin: "خليجي - عمان",
                accident: "لا",
                warranty: "6 سنوات"
            },
            rating: 4.6,
            featured: true
        }
    ],

    // تهيئة النظام
    init: function() {
        this.renderCars();
        this.initEventListeners();
        this.initFilters();
    },

    // عرض السيارات
    renderCars: function(filteredCars = null) {
        const carsGrid = document.getElementById('carsGrid');
        const carsToRender = filteredCars || this.cars;
        
        if (carsToRender.length === 0) {
            carsGrid.innerHTML = `
                <div class="no-results">
                    <i class="fas fa-search" style="font-size: 3rem; color: #6c757d; margin-bottom: 1rem;"></i>
                    <h3>لا توجد سيارات مطابقة للبحث</h3>
                    <p>جرب تعديل عوامل التصفية أو البحث بكلمات أخرى</p>
                    <button class="btn btn-primary" onclick="CarsSystem.resetFilters()">عرض جميع السيارات</button>
                </div>
            `;
            return;
        }

        carsGrid.innerHTML = carsToRender.map(car => `
            <div class="car-card" data-brand="${car.brand}" data-type="${car.type}" data-price="${car.price}" data-year="${car.year}">
                ${car.featured ? '<div class="car-badge new">مميز</div>' : ''}
                ${car.type === 'electric' ? '<div class="car-badge electric">كهربائي</div>' : ''}
                ${car.type === 'luxury' ? '<div class="car-badge luxury">فاخر</div>' : ''}
                
                <div class="car-image">
                    ${car.image}
                </div>
                
                <div class="car-content">
                    <div class="car-brand">
                        <div class="brand-logo">${this.getBrandLogo(car.brand)}</div>
                        <h3>${car.brandName}</h3>
                    </div>
                    <div class="car-model">${car.model}</div>
                    
                    <div class="car-specs">
                        <div class="spec-item">
                            <i class="fas fa-calendar"></i>
                            <span>${car.year}</span>
                        </div>
                        <div class="spec-item">
                            <i class="fas fa-car"></i>
                            <span>${this.getTypeName(car.type)}</span>
                        </div>
                        <div class="spec-item">
                            <i class="fas fa-gas-pump"></i>
                            <span>${car.specs.fuel}</span>
                        </div>
                        <div class="spec-item">
                            <i class="fas fa-users"></i>
                            <span>${car.specs.seats} مقاعد</span>
                        </div>
                    </div>
                    
                    <div class="rating-stars">
                        <span class="rating-value">${car.rating}</span>
                        ${this.renderStars(car.rating)}
                    </div>
                    
                    <div class="car-price">
                        <div class="price-amount">${this.formatPrice(car.price)} ر.ع</div>
                        <div class="price-label">السعر يشمل الضريبة</div>
                    </div>
                    
                    <div class="car-actions">
                        <button class="btn-details" onclick="CarsSystem.showCarDetails(${car.id})">
                            <i class="fas fa-info-circle"></i> التفاصيل
                        </button>
                        <button class="btn-inquire" onclick="CarsSystem.showInquiryForm(${car.id})">
                            <i class="fas fa-question-circle"></i> استفسار
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    },

    // عرض تفاصيل السيارة
    showCarDetails: function(carId) {
        const car = this.cars.find(c => c.id === carId);
        if (!car) return;

        const modalHTML = `
            <div class="modal car-details-modal" id="carDetailsModal">
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>${car.brandName} - ${car.model}</h3>
                        <span class="close" onclick="CarsSystem.closeModal('carDetailsModal')">&times;</span>
                    </div>
                    <div class="modal-body">
                        <div class="car-gallery">
                            <div class="main-image">
                                ${car.image}
                            </div>
                            <div class="thumbnails">
                                <div class="thumbnail">${car.image}</div>
                                <div class="thumbnail">🛞</div>
                            </div>
                        </div>
                        
                        <div class="details-grid">
                            <div class="detail-group">
                                <h4>المواصفات الأساسية</h4>
                                <div class="detail-item">
                                    <span class="detail-label">سنة الموديل</span>
                                    <span class="detail-value">${car.year}</span>
                                </div>
                                <div class="detail-item">
                                    <span class="detail-label">نوع السيارة</span>
                                    <span class="detail-value">${this.getTypeName(car.type)}</span>
                                </div>
                                <div class="detail-item">
                                    <span class="detail-label">المحرك</span>
                                    <span class="detail-value">${car.specs.engine}</span>
                                </div>
                                <div class="detail-item">
                                    <span class="detail-label">ناقل الحركة</span>
                                    <span class="detail-value">${car.specs.transmission}</span>
                                </div>
                            </div>
                            
                            <div class="detail-group">
                                <h4>التفاصيل الفنية</h4>
                                <div class="detail-item">
                                    <span class="detail-label">نوع الوقود</span>
                                    <span class="detail-value">${car.specs.fuel}</span>
                                </div>
                                <div class="detail-item">
                                    <span class="detail-label">سعة الخزان</span>
                                    <span class="detail-value">${car.specs.fuelCapacity || car.specs.range}</span>
                                </div>
                                <div class="detail-item">
                                    <span class="detail-label">عدد المقاعد</span>
                                    <span class="detail-value">${car.specs.seats}</span>
                                </div>
                                <div class="detail-item">
                                    <span class="detail-label">الممشي</span>
                                    <span class="detail-value">${car.specs.mileage}</span>
                                </div>
                            </div>
                            
                            <div class="detail-group">
                                <h4>معلومات التسجيل</h4>
                                <div class="detail-item">
                                    <span class="detail-label">بلد المنشأ</span>
                                    <span class="detail-value">${car.specs.origin}</span>
                                </div>
                                <div class="detail-item">
                                    <span class="detail-label">الحوادث</span>
                                    <span class="detail-value" style="color: ${car.specs.accident === 'لا' ? '#28a745' : '#dc3545'}">
                                        ${car.specs.accident}
                                    </span>
                                </div>
                                <div class="detail-item">
                                    <span class="detail-label">الضمان</span>
                                    <span class="detail-value">${car.specs.warranty}</span>
                                </div>
                                <div class="detail-item">
                                    <span class="detail-label">رقم الشاصي</span>
                                    <span class="detail-value">${this.generateChassisNumber()}</span>
                                </div>
                            </div>
                        </div>
                        
                        ${car.specs.accident !== 'لا' ? `
                            <div class="accident-history">
                                <h5>📝 تاريخ الحوادث والإصلاحات</h5>
                                <p>${car.specs.accidentDetails || 'لا توجد تفاصيل إضافية عن الحوادث'}</p>
                            </div>
                        ` : ''}
                        
                        <div class="car-price" style="text-align: center; margin: 2rem 0;">
                            <div class="price-amount" style="font-size: 2rem;">${this.formatPrice(car.price)} ر.ع</div>
                            <div class="price-label">السعر النهائي شامل جميع الرسوم</div>
                        </div>
                        
                        <div class="form-actions" style="display: flex; gap: 1rem;">
                            <button class="btn btn-primary" style="flex: 1;" onclick="CarsSystem.showInquiryForm(${car.id})">
                                <i class="fas fa-phone"></i> طلب مكالمة
                            </button>
                            <button class="btn btn-secondary" style="flex: 1;" onclick="CarsSystem.testDriveRequest(${car.id})">
                                <i class="fas fa-car"></i> طلب تجربة قيادة
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        this.showModal('carDetailsModal');
    },

    // نظام التصفية
    initFilters: function() {
        const brandFilter = document.getElementById('brandFilter');
        const typeFilter = document.getElementById('typeFilter');
        const priceFilter = document.getElementById('priceFilter');
        const yearFilter = document.getElementById('yearFilter');
        const searchInput = document.getElementById('carSearch');
        const resetBtn = document.getElementById('resetFilters');

        [brandFilter, typeFilter, priceFilter, yearFilter].forEach(filter => {
            filter.addEventListener('change', () => this.applyFilters());
        });

        searchInput.addEventListener('input', () => this.applyFilters());
        resetBtn.addEventListener('click', () => this.resetFilters());
    },

    applyFilters: function() {
        const brand = document.getElementById('brandFilter').value;
        const type = document.getElementById('typeFilter').value;
        const price = document.getElementById('priceFilter').value;
        const year = document.getElementById('yearFilter').value;
        const search = document.getElementById('carSearch').value.toLowerCase();

        let filteredCars = this.cars.filter(car => {
            // تصفية العلامة التجارية
            if (brand !== 'all' && car.brand !== brand) return false;
            
            // تصفية النوع
            if (type !== 'all' && car.type !== type) return false;
            
            // تصفية السعر
            if (price !== 'all') {
                const [min, max] = price.split('-').map(p => p === '+' ? Infinity : parseInt(p));
                if (price.endsWith('+')) {
                    if (car.price < min) return false;
                } else {
                    if (car.price < min || car.price > max) return false;
                }
            }
            
            // تصفية السنة
            if (year !== 'all') {
                if (year.includes('-')) {
                    const [start, end] = year.split('-').map(y => parseInt(y));
                    if (car.year < start || car.year > end) return false;
                } else {
                    if (car.year !== parseInt(year)) return false;
                }
            }
            
            // البحث
            if (search) {
                const searchTerms = [
                    car.brandName,
                    car.model,
                    car.type,
                    this.getTypeName(car.type)
                ].map(term => term.toLowerCase());
                
                if (!searchTerms.some(term => term.includes(search))) return false;
            }
            
            return true;
        });

        this.renderCars(filteredCars);
    },

    resetFilters: function() {
        document.getElementById('brandFilter').value = 'all';
        document.getElementById('typeFilter').value = 'all';
        document.getElementById('priceFilter').value = 'all';
        document.getElementById('yearFilter').value = 'all';
        document.getElementById('carSearch').value = '';
        this.renderCars();
    },

    // طلب سيارة مخصصة
    initCustomOrder: function() {
        const modal = document.getElementById('customOrderModal');
        const openBtn = document.getElementById('customOrder');
        const closeBtn = document.querySelector('#customOrderModal .close');
        const cancelBtn = document.getElementById('cancelCustomOrder');
        const form = document.getElementById('customOrderForm');

        openBtn.addEventListener('click', () => this.showModal('customOrderModal'));
        closeBtn.addEventListener('click', () => this.closeModal('customOrderModal'));
        cancelBtn.addEventListener('click', () => this.closeModal('customOrderModal'));

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.submitCustomOrder(new FormData(form));
        });

        // إغلاق النافذة عند النقر خارجها
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeModal('customOrderModal');
            }
        });
    },

    submitCustomOrder: function(formData) {
        const orderData = {
            brand: formData.get('brand'),
            model: formData.get('model'),
            year: formData.get('year'),
            type: formData.get('type'),
            specs: formData.getAll('specs'),
            budget: formData.get('budget'),
            customerName: formData.get('customerName'),
            phone: formData.get('phone'),
            email: formData.get('email'),
            notes: formData.get('notes'),
            timestamp: new Date().toISOString(),
            status: 'قيد المراجعة'
        };

        // حفظ الطلب في localStorage (في بيئة حقيقية، سيرسل للخادم)
        const orders = JSON.parse(localStorage.getItem('customOrders') || '[]');
        orders.push({
            id: Date.now(),
            ...orderData
        });
        localStorage.setItem('customOrders', JSON.stringify(orders));

        // عرض رسالة النجاح
        alert(`
        ✅ تم استلام طلبك بنجاح!

        تفاصيل الطلب:
        - السيارة: ${this.getBrandName(orderData.brand)} - ${orderData.model}
        - السنة: ${orderData.year}
        - نوع السيارة: ${this.getTypeName(orderData.type)}
        
        📞 سيتواصل معك موظف المبيعات خلال 24 ساعة
        على الرقم: ${orderData.phone}
        
        ملاحظة: طلبات السيارات المخصصة تتطلب دفع 50% مقدم
        `);

        this.closeModal('customOrderModal');
        document.getElementById('customOrderForm').reset();
    },

    // وظائف مساعدة
    getBrandLogo: function(brand) {
        const logos = {
            toyota: 'T',
            mercedes: 'M',
            bmw: 'B',
            audi: 'A',
            lamborghini: 'L',
            ferrari: 'F',
            porsche: 'P',
            hyundai: 'H',
            nissan: 'N',
            tesla: '⚡',
            'range rover': 'R',
            'land rover': 'LR',
            mitsubishi: 'M',
            lexus: 'L'
        };
        return logos[brand] || 'C';
    },

    getTypeName: function(type) {
        const types = {
            sedan: 'سيدان',
            suv: 'دفع رباعي',
            electric: 'كهربائية',
            sports: 'رياضية',
            family: 'عائلية',
            truck: 'شاحنات صغيرة',
            luxury: 'فاخرة'
        };
        return types[type] || type;
    },

    getBrandName: function(brand) {
        const brands = {
            toyota: 'تويوتا',
            mercedes: 'مرسيدس',
            bmw: 'بي إم دبليو',
            audi: 'أودي',
            lamborghini: 'لامبورغيني',
            ferrari: 'فيراري',
            porsche: 'بورش',
            hyundai: 'هيونداي',
            nissan: 'نيسان',
            tesla: 'تسلا',
            'range rover': 'رينج روفر',
            'land rover': 'لاند روفر',
            mitsubishi: 'ميتسوبيشي',
            lexus: 'لكزس'
        };
        return brands[brand] || brand;
    },

    renderStars: function(rating) {
        let stars = '';
        for (let i = 1; i <= 5; i++) {
            stars += `<i class="fas fa-star star ${i <= rating ? 'filled' : ''}"></i>`;
        }
        return stars;
    },

    formatPrice: function(price) {
        return price.toLocaleString('ar-OM');
    },

    generateChassisNumber: function() {
        return 'VIN' + Math.random().toString(36).substr(2, 9).toUpperCase();
    },

    showModal: function(modalId) {
        document.getElementById(modalId).style.display = 'block';
    },

    closeModal: function(modalId) {
        document.getElementById(modalId).style.display = 'none';
    },

    showInquiryForm: function(carId) {
        const car = this.cars.find(c => c.id === carId);
        alert(`
        📞 استفسار عن: ${car.brandName} - ${car.model}
        
        سعر السيارة: ${this.formatPrice(car.price)} ر.ع
        سنة الموديل: ${car.year}
        
        سيتواصل معك فريق المبيعات قريباً
        للرد على استفساراتك وتحديد موعد التجربة
        `);
    },

    testDriveRequest: function(carId) {
        const car = this.cars.find(c => c.id === carId);
        const phone = prompt(`🚗 طلب تجربة قيادة\n\n${car.brandName} - ${car.model}\n\nالرجاء إدخال رقم هاتفك:`);
        if (phone) {
            alert(`✅ تم استلام طلب تجربة القيادة\n\nسنتصل بك على الرقم: ${phone}\nلتحديد الموعد المناسب`);
        }
    }
};

// تهيئة النظام عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    CarsSystem.init();
    CarsSystem.initCustomOrder();
});
