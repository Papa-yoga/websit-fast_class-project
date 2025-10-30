#!/bin/bash

echo "🔄 إعادة تعيين إعدادات الـ remote..."
echo "================================"

echo "1. إزالة الـ remote الحالي..."
git remote remove origin

echo "2. إضافة الـ remote جديد..."
git remote add origin https://github.com/Papa-yoga/fastclass-website-project.git

echo "3. التحقق..."
git remote -v

echo "4. الرفع النهائي..."
git push -u origin main --force

if [ $? -eq 0 ]; then
    echo "✅ النجاح!"
else
    echo "🔧 جرب مع التوكن مباشرة..."
    git push https://Papa-yoga:TOKEN_REMOVED@github.com/Papa-yoga/fastclass-website-project.git main --force
fi
