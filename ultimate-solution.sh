#!/bin/bash

echo "🎯 الحل النهائي لمشروع FAST CLASS CARS"
echo "===================================="

echo ""
echo "🔍 المشكلة: المستودع يظهر فارغ على GitHub"
echo "💡 الحل: رفع كامل الملفات من البداية"

echo ""
echo "1. 📦 تجهيز الملفات للرفع..."
# التأكد من أننا في المجلد الصحيح
cd ~/fast-class-cars

echo "2. 🗑️ تنظيف أي آثار للتوكن..."
find . -name "*.sh" -exec sed -i 's/TOKEN_REMOVED/TOKEN_REMOVED/g' {} \;

echo "3. 🔄 إعادة تعيين Git تماماً..."
rm -rf .git
git init
git config user.name "Papa-yoga"
git config user.email "ayman500t@gmail.com"

echo "4. 📁 إضافة جميع الملفات..."
git add .

echo "5. 💾 حفظ أولي..."
git commit -m "🚀 الإطلاق الرسمي - موقع FAST CLASS CARS المتكامل

• واجهة عربية متكاملة (RTL)
• نظام سيارات متقدم مع تصفية
• حاسبة تمويل ذكية (1-12 سنة)
• لوحة إدارة متكاملة
• تصميم متجاوب لجميع الأجهزة
• موقع متكامل جاهز للتشغيل"

echo "6. 🔗 الربط مع GitHub..."
git remote add origin https://github.com/Papa-yoga/fastclass-website-project.git

echo "7. 📤 الرفع النهائي..."
echo "⏳ جاري الرفع... سيطلب منك التوكن: TOKEN_REMOVED"
git push -u origin main --force

if [ $? -eq 0 ]; then
    echo ""
    echo "🎉 🎉 🎉 النجاح الكامل! 🎉 🎉 🎉"
    echo "🌐 شاهد مشروعك الآن: https://github.com/Papa-yoga/fastclass-website-project"
else
    echo ""
    echo "❌ فشل الرفع. جرب الطريقة البديلة..."
    ./alternative-final.sh
fi
