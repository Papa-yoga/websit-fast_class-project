#!/bin/bash

echo "💾 حفظ التغييرات النهائية والمزامنة..."
echo "===================================="

echo "1. 📦 إضافة الملفات الجديدة..."
git add .

echo "2. 💾 حفظ التغييرات..."
git commit -m "إضافة سكريبتات التحقق والأدوات المساعدة"

echo "3. 📤 رفع التغييرات إلى GitHub..."
read -s -p "أدخل رمز التوكن: " token
echo ""

git push https://Papa-yoga:$token@github.com/Papa-yoga/fastclass-website-project.git main

if [ $? -eq 0 ]; then
    echo ""
    echo "🎉 🎉 🎉 تم حفظ كل التغييرات! 🎉 🎉 🎉"
    echo ""
    echo "✅ الحالة النهائية:"
    git status
    echo ""
    echo "🌐 مشروعك كامل على: https://github.com/Papa-yoga/fastclass-website-project"
else
    echo "❌ فشل الرفع"
fi

unset token
