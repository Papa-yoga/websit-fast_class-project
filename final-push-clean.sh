#!/bin/bash

echo "🚀 الرفع النهائي الآمن..."
echo "======================="

echo "1. 🔍 التحقق من الـ remote..."
git remote -v

echo ""
echo "2. 📤 محاولة الرفع المباشر..."
echo "استخدم التوكن: TOKEN_REMOVED"

# الطريقة الأولى: مع تخزين مؤقت آمن
TOKEN="TOKEN_REMOVED"
git push https://Papa-yoga:${TOKEN}@github.com/Papa-yoga/fastclass-website-project.git main --force

if [ $? -eq 0 ]; then
    echo ""
    echo "🎉 🎉 🎉 تم الرفع بنجاح! 🎉 🎉 🎉"
    echo "🌐 المشروع الآن نظيف وآمن على GitHub"
else
    echo ""
    echo "❌ فشل الرفع. جرب الطريقة البديلة..."
    # الطريقة البديلة: push عادي
    git push origin main --force
fi

unset TOKEN
