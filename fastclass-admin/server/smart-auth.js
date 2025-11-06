const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

class SmartAuth {
    constructor() {
        this.configPath = path.join(__dirname, '../config');
        this.ensureConfig();
    }

    ensureConfig() {
        if (!fs.existsSync(this.configPath)) {
            fs.mkdirSync(this.configPath, { recursive: true });
        }

        const configFile = path.join(this.configPath, 'system.json');
        
        try {
            if (!fs.existsSync(configFile)) {
                this.createDefaultConfig();
            } else {
                const content = fs.readFileSync(configFile, 'utf8');
                JSON.parse(content);
            }
        } catch (error) {
            console.log('🔧 إصلاح ملف الإعدادات التالف...');
            this.createDefaultConfig();
        }
    }

    createDefaultConfig() {
        const defaultConfig = {
            master: {
                email: "ayman500t@gmail.com",
                verified: false
            },
            admins: [],
            settings: {
                sessionHours: 24,
                maxAttempts: 5,
                language: "en",
                logo: "/assets/logo.png"
            }
        };

        fs.writeFileSync(
            path.join(this.configPath, 'system.json'),
            JSON.stringify(defaultConfig, null, 2)
        );
    }

    getConfig() {
        try {
            const content = fs.readFileSync(
                path.join(this.configPath, 'system.json'), 'utf8'
            );
            return JSON.parse(content);
        } catch (error) {
            console.log('❌ خطأ في قراءة الإعدادات، إنشاء إعدادات جديدة...');
            this.createDefaultConfig();
            return this.getConfig();
        }
    }

    saveConfig(config) {
        fs.writeFileSync(
            path.join(this.configPath, 'system.json'),
            JSON.stringify(config, null, 2)
        );
    }

    async requestMasterVerification() {
        const config = this.getConfig();
        const code = this.generateCode(6);
        
        config.master.verificationCode = code;
        config.master.verificationTime = Date.now();
        this.saveConfig(config);

        console.log('🔐 رمز التحقق:', code);
        return { success: true, code: code, email: config.master.email };
    }

    verifyMaster(code) {
        const config = this.getConfig();
        
        if (!config.master.verificationCode) {
            return { success: false, error: "لم يتم طلب تحقق" };
        }

        const isExpired = Date.now() - config.master.verificationTime > 600000;
        
        if (isExpired) {
            return { success: false, error: "انتهت صلاحية الرمز" };
        }

        if (config.master.verificationCode === code) {
            config.master.verified = true;
            config.master.verificationCode = null;
            this.saveConfig(config);
            return { success: true };
        }

        return { success: false, error: "الرمز غير صحيح" };
    }

    registerAdmin(name, phone, permissions = 'partial') {
        const config = this.getConfig();
        
        if (!config.master.verified) {
            return { success: false, error: "تحقق من المدير الرئيسي أولاً" };
        }

        if (config.admins.some(admin => admin.phone === phone)) {
            return { success: false, error: "رقم الهاتف مسجل مسبقاً" };
        }

        const admin = {
            id: 'a' + Date.now(),
            name: name,
            phone: phone,
            permissions: permissions,
            created: new Date().toISOString(),
            active: true
        };

        config.admins.push(admin);
        this.saveConfig(config);

        return { success: true, admin: admin };
    }

    loginAdmin(phone) {
        const config = this.getConfig();
        const admin = config.admins.find(a => a.phone === phone && a.active);
        
        if (!admin) {
            return { success: false, error: "غير مسجل أو غير مفعل" };
        }

        const session = {
            id: 's' + Date.now(),
            adminId: admin.id,
            loginTime: new Date().toISOString(),
            expires: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
        };

        this.saveSession(session);
        
        return { 
            success: true, 
            session: session,
            admin: { name: admin.name, permissions: admin.permissions }
        };
    }

    verifySession(sessionId) {
        const sessions = this.getSessions();
        const session = sessions.find(s => s.id === sessionId);
        
        if (!session) return { valid: false };
        
        const expired = new Date(session.expires) < new Date();
        if (expired) {
            this.removeSession(sessionId);
            return { valid: false };
        }

        return { valid: true, session: session };
    }

    generateCode(length) {
        return crypto.randomBytes(length)
            .toString('base64')
            .replace(/[+/=]/g, '')
            .substring(0, length)
            .toUpperCase();
    }

    getSessions() {
        const sessionsFile = path.join(this.configPath, 'sessions.json');
        try {
            if (!fs.existsSync(sessionsFile)) {
                return [];
            }
            const content = fs.readFileSync(sessionsFile, 'utf8');
            return JSON.parse(content);
        } catch {
            return [];
        }
    }

    saveSession(session) {
        const sessions = this.getSessions();
        sessions.push(session);
        fs.writeFileSync(
            path.join(this.configPath, 'sessions.json'),
            JSON.stringify(sessions, null, 2)
        );
    }

    removeSession(sessionId) {
        const sessions = this.getSessions().filter(s => s.id !== sessionId);
        fs.writeFileSync(
            path.join(this.configPath, 'sessions.json'),
            JSON.stringify(sessions, null, 2)
        );
    }
}

module.exports = SmartAuth;
