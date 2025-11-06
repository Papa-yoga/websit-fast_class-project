// =============================================
// 🚗 FAST CLASS CARS - Admin System
// =============================================

class AdminSystem {
    constructor() {
        this.isAuthenticated = false;
        this.adminToken = null;
        this.init();
    }

    init() {
        console.log('🔐 Admin System Initialized');
        this.checkExistingSession();
        this.setupEventListeners();
    }

    // التحقق من الجلسة الحالية
    checkExistingSession() {
        const token = localStorage.getItem('adminToken');
        const expiry = localStorage.getItem('adminTokenExpiry');
        
        if (token && expiry && Date.now() < parseInt(expiry)) {
            this.isAuthenticated = true;
            this.adminToken = token;
            this.showDashboard();
        }
    }

    // إعداد مستمعي الأحداث
    setupEventListeners() {
        const loginForm = document.getElementById('adminLoginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin();
            });
        }

        // إدخال بالإدخال في حقول النموذج
        document.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && e.target.form && e.target.form.id === 'adminLoginForm') {
                this.handleLogin();
            }
        });
    }

    // معالجة تسجيل الدخول
    async handleLogin() {
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value;

        // التحقق من الحقول
        if (!username || !password) {
            this.showMessage('يرجى ملء جميع الحقول', 'error');
            return;
        }

        // إظهار تحميل
        this.showMessage('جاري التحقق من البيانات...', 'info');

        // محاكاة التحقق من الخادم
        setTimeout(() => {
            if (this.verifyCredentials(username, password)) {
                this.loginSuccess();
            } else {
                this.showMessage('اسم المستخدم أو كلمة المرور غير صحيحة', 'error');
            }
        }, 1500);
    }

    // التحقق من بيانات الدخول
    verifyCredentials(username, password) {
        // في البيئة الحقيقية، يجب الاتصال بالخادم
        const validUsers = {
            'admin': 'fastclass2024',
            'manager': 'manager123',
            'sales': 'sales456'
        };
        
        return validUsers[username] === password;
    }

    // تسجيل الدخول الناجح
    loginSuccess() {
        this.isAuthenticated = true;
        
        // إنشاء token افتراضي
        this.adminToken = this.generateToken();
        const expiryTime = Date.now() + (24 * 60 * 60 * 1000); // 24 ساعة
        
        // حفظ في localStorage
        localStorage.setItem('adminToken', this.adminToken);
        localStorage.setItem('adminTokenExpiry', expiryTime.toString());
        localStorage.setItem('adminUsername', document.getElementById('username').value);

        this.showMessage('تم تسجيل الدخول بنجاح!', 'success');
        
        setTimeout(() => {
            this.showDashboard();
        }, 1000);
    }

    // توليد token افتراضي
    generateToken() {
        return 'admin_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now().toString(36);
    }

    // عرض لوحة التحكم
    showDashboard() {
        const loginSection = document.getElementById('adminLogin');
        const dashboardSection = document.getElementById('adminDashboard');
        
        if (loginSection) loginSection.style.display = 'none';
        
        if (!dashboardSection) {
            this.createDashboard();
        } else {
            dashboardSection.style.display = 'block';
        }
    }

    // إنشاء لوحة التحكم
    createDashboard() {
        const adminContainer = document.querySelector('.admin-container');
        
        const dashboardHTML = `
            <div id="adminDashboard" class="admin-dashboard">
                <nav class="admin-nav">
                    <h2>🚗 لوحة تحكم FAST CLASS CARS</h2>
                    <div class="admin-nav-buttons">
                        <button class="btn btn-outline" onclick="admin.showStats()">
                            📊 الإحصائيات
                        </button>
                        <button class="btn btn-primary" onclick="admin.logout()">
                            🚪 تسجيل خروج
                        </button>
                    </div>
                </nav>
                
                <div class="admin-content">
                    <div class="admin-section">
                        <h3>👋 مرحباً بك في نظام الإدارة</h3>
                        <p>يمكنك من هنا إدارة جميع جوانب الموقع بسهولة وأمان.</p>
                    </div>

                    <div class="admin-section">
                        <h3>🚗 إدارة السيارات</h3>
                        <p>سيتم تفعيل نظام إدارة السيارات قريباً...</p>
                        <button class="btn btn-primary" onclick="admin.showMessage('سيتم تفعيل هذه الميزة قريباً', 'info')">
                            إضافة سيارة جديدة
                        </button>
                    </div>

                    <div class="admin-section">
                        <h3>⚙️ إعدادات الموقع</h3>
                        <p>إدارة الشعار والعنوان والإعدادات العامة.</p>
                        <button class="btn btn-outline" onclick="admin.manageSiteSettings()">
                            فتح الإعدادات
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        adminContainer.insertAdjacentHTML('afterend', dashboardHTML);
    }

    // إظهار الرسائل
    showMessage(message, type = 'info') {
        // إنشاء عنصر الرسالة
        const messageDiv = document.createElement('div');
        messageDiv.className = `admin-message admin-message-${type}`;
        messageDiv.innerHTML = `
            <div class="admin-message-content">
                <span class="admin-message-text">${message}</span>
                <button class="admin-message-close" onclick="this.parentElement.parentElement.remove()">
                    &times;
                </button>
            </div>
        `;

        // إضافة الأنماط إذا لم تكن موجودة
        this.injectMessageStyles();

        document.body.appendChild(messageDiv);

        // إظهار الرسالة
        setTimeout(() => messageDiv.classList.add('show'), 100);

        // إخفاء تلقائي بعد 5 ثواني
        if (type !== 'error') {
            setTimeout(() => {
                messageDiv.classList.remove('show');
                setTimeout(() => {
                    if (messageDiv.parentElement) {
                        messageDiv.remove();
                    }
                }, 300);
            }, 5000);
        }

        return messageDiv;
    }

    // حقن أنماط الرسائل
    injectMessageStyles() {
        if (document.getElementById('admin-message-styles')) return;

        const styles = `
            .admin-message {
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
            
            .admin-message.show {
                transform: translateX(0);
            }
            
            .admin-message-content {
                padding: 1rem;
                display: flex;
                align-items: center;
                justify-content: space-between;
            }
            
            .admin-message-close {
                background: none;
                border: none;
                font-size: 1.2rem;
                cursor: pointer;
                color: var(--dark-gray);
            }
            
            .admin-message-success { border-right-color: #28a745; }
            .admin-message-error { border-right-color: #dc3545; }
            .admin-message-warning { border-right-color: #ffc107; }
            .admin-message-info { border-right-color: var(--gold); }
        `;

        const styleElement = document.createElement('style');
        styleElement.id = 'admin-message-styles';
        styleElement.textContent = styles;
        document.head.appendChild(styleElement);
    }

    // وظائف لوحة التحكم
    showStats() {
        this.showMessage('📊 نظام الإحصائيات قيد التطوير', 'info');
    }

    manageSiteSettings() {
        this.showMessage('⚙️ نظام الإعدادات قيد التطوير', 'info');
    }

    // تسجيل الخروج
    logout() {
        if (confirm('هل أنت متأكد من تسجيل الخروج؟')) {
            this.isAuthenticated = false;
            this.adminToken = null;
            
            // مسح البيانات المحفوظة
            localStorage.removeItem('adminToken');
            localStorage.removeItem('adminTokenExpiry');
            localStorage.removeItem('adminUsername');
            
            this.showMessage('تم تسجيل الخروج بنجاح', 'success');
            
            setTimeout(() => {
                window.location.href = 'admin.html';
            }, 1000);
        }
    }
}

// تهيئة نظام الإدارة
const admin = new AdminSystem();

// جعل النظام متاحاً globally
window.admin = admin;
