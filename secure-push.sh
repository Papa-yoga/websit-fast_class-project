#!/bin/bash

echo "🔐 رفع آمن بدون تخزين التوكن..."
echo "=============================="

read -s -p "أدخل رمز التوكن: " token
echo ""

# رفع الملفات
git push https://Papa-yoga:$token@github.com/Papa-yoga/fastclass-website-project.git main

if [ $? -eq 0 ]; then
    echo "✅ تم الرفع بنجاح!"
else
    echo "❌ فشل الرفع"
fi

# مسح التوكن من الذاكرة
unset token
