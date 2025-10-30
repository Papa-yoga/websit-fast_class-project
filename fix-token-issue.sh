#!/bin/bash

echo "🔒 إصلاح مشكلة الأمان مع GitHub..."
echo "================================"

echo "1. 🔍 البحث عن الملفات التي تحتوي على التوكن..."
grep -r "YOUR_TOKEN_HERE" . --include="*.sh"

echo ""
echo "2. 🗑️ إزالة التوكن من الملفات..."
# استبدال التوكن في جميع الملفات
find . -name "*.sh" -exec sed -i 's/YOUR_TOKEN_HERE/YOUR_TOKEN_HERE/g' {} \;

echo "✅ تم إزالة التوكن من الملفات"

echo ""
echo "3. 💾 إنشاء commit جديد آمن..."
git add .
git commit -m "إزالة التوكن لأسباب أمنية"

echo ""
echo "4. 📤 رفع الملفات الآمنة..."
git push origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "🎉 🎉 🎉 تم الرفع بنجاح! 🎉 🎉 🎉"
    echo "🌐 مشروعك الآن على: https://github.com/Papa-yoga/fastclass-website-project"
else
    echo ""
    echo "❌ لا يزال هناك مشكلة"
    echo "🔧 جرب الحل البديل..."
    ./alternative-push.sh
fi
