#!/bin/bash

echo "🔄 الطريقة البديلة للرفع..."
echo "=========================="

echo "1. 🔄 إعادة تعيين الـ commit الأخير..."
git reset --soft HEAD~1

echo "2. 🗑️ إزالة التوكن من الملفات..."
find . -name "*.sh" -exec sed -i 's/TOKEN_REMOVED_FOR_SECURITY/TOKEN_REMOVED_FOR_SECURITY/g' {} \;

echo "3. 💾 إنشاء commit جديد..."
git add .
git commit -m "🚀 الإصدار الأول - موقع FAST CLASS CARS المتكامل

• واجهة عربية متكاملة (RTL)
• نظام سيارات متقدم مع تصفية
• حاسبة تمويل ذكية (1-12 سنة) 
• لوحة إدارة متكاملة
• تصميم متجاوب لجميع الأجهزة"

echo "4. 📤 الرفع النهائي..."
git push origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "🎉 النجاح! المشروع الآن على GitHub"
    echo "🔗 الرابط: https://github.com/Papa-yoga/fastclass-website-project"
fi
