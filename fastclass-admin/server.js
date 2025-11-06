const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const SmartAuth = require('./server/smart-auth.js');
const auth = new SmartAuth();

const serverHelpers = {
    sendJSON(res, status, data) {
        res.writeHead(status, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(data));
    },
    
    serveFile(req, res, pathname) {
        let filePath = '.' + pathname;
        
        const routes = {
            '/admin': './fastclass-admin/admin/login.html',
            '/dashboard': './fastclass-admin/admin/dashboard.html',
            '/': './index.html'
        };
        
        if (routes[pathname]) {
            filePath = routes[pathname];
        }
        
        // إصلاح المسارات للملفات الثابتة
        if (pathname.startsWith('/components/') || pathname.startsWith('/css/') || pathname.startsWith('/js/')) {
            filePath = '.' + pathname;
        }
        
        if (pathname.startsWith('/assets/')) {
            filePath = './fastclass-admin' + pathname;
        }
        
        fs.readFile(filePath, (err, content) => {
            if (err) {
                console.log('❌ ملف غير موجود:', filePath);
                res.writeHead(404);
                res.end('404 - Not Found');
            } else {
                const ext = path.extname(filePath);
                const types = {
                    '.html': 'text/html; charset=utf-8',
                    '.css': 'text/css',
                    '.js': 'application/javascript',
                    '.png': 'image/png',
                    '.jpg': 'image/jpeg',
                    '.jpeg': 'image/jpeg'
                };
                res.writeHead(200, { 'Content-Type': types[ext] || 'text/plain' });
                res.end(content);
            }
        });
    }
};

const server = http.createServer(async (req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;
    
    // CORS بسيط
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    
    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }
    
    console.log('🌐 طلب:', req.method, pathname);
    
    // API بسيط ومركزي
    if (req.method === 'POST') {
        let body = '';
        req.on('data', chunk => body += chunk.toString());
        req.on('end', async () => {
            try {
                const data = body ? JSON.parse(body) : {};
                let result;
                
                switch (pathname) {
                    case '/api/request-verify':
                        result = await auth.requestMasterVerification();
                        break;
                    case '/api/verify-master':
                        result = auth.verifyMaster(data.code);
                        break;
                    case '/api/register-admin':
                        result = auth.registerAdmin(data.name, data.phone, data.permissions);
                        break;
                    case '/api/login-admin':
                        result = auth.loginAdmin(data.phone);
                        break;
                    case '/api/verify-session':
                        result = auth.verifySession(data.sessionId);
                        break;
                    default:
                        result = { error: "مسار غير معروف" };
                }
                
                serverHelpers.sendJSON(res, 200, result);
            } catch (error) {
                console.log('❌ خطأ في معالجة الطلب:', error);
                serverHelpers.sendJSON(res, 500, { error: error.message });
            }
        });
    } else {
        serverHelpers.serveFile(req, res, pathname);
    }
});

const PORT = 8080;
server.listen(PORT, '0.0.0.0', () => {
    console.log('🎉 ========== نظام فاست كلاس يعمل ==========');
    console.log('🚀 الخادم: http://localhost:' + PORT);
    console.log('🔐 الإدارة: http://localhost:' + PORT + '/admin');
    console.log('🏠 الموقع: http://localhost:' + PORT);
    console.log('💡 النظام المصحح - جاهز للاختبار');
    console.log('📁 المسار:', __dirname);
});
