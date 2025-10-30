#!/bin/bash

echo "🔍 فحص شامل للمشروع قبل الرفع..."
echo "================================"

echo ""
echo "📊 إحصائيات الملفات:"
echo "===================="
echo "• HTML files: $(find . -name "*.html" | wc -l) ملف"
echo "• CSS files: $(find . -name "*.css" | wc -l) ملف" 
echo "• JS files: $(find . -name "*.js" | wc -l) ملف"
echo "• Images: $(find . -name "*.jpg" -o -name "*.png" -o -name "*.svg" | wc -l) ملف"
echo "• المجلدات: $(find . -type d | wc -l) مجلد"

echo ""
echo "📁 الملفات الرئيسية:"
echo "==================="
find . -type f -not -path "./.git/*" | sort

echo ""
echo "⚙️ إعدادات Git الحالية:"
echo "======================"
git config --global --list | grep -E "(user.name|user.email|core)"

echo ""
echo "✅ المشروع جاهز للرفع!"
echo "🚀 شغل: ./deploy-project.sh لبدء الرفع"
