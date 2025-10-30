#!/bin/bash

echo "🚀 رفع المشروع باستخدام رمز الوصول..."
echo "==================================="

echo ""
echo "🔐 استخدم رمز الوصول الشخصي (PAT) بدلاً من كلمة المرور"
echo ""

# دفع التغييرات
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "🎉 تم رفع المشروع بنجاح!"
    echo "🌐 المستودع: https://github.com/Papa-yoga/fastclass-website-project"
else
    echo ""
    echo "❌ فشل الرفع"
    echo "🔧 تأكد من:"
    echo "   - إنشاء رمز الوصول من https://github.com/settings/tokens"
    echo "   - اختيار صلاحية 'repo'"
    echo "   - نسخ الرمز بشكل صحيح"
fi
