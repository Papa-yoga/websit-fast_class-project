#!/bin/bash

echo "🔧 إعداد Git لحساب Papa-yoga..."
echo "================================"

# إعداد البيانات الأساسية
git config --global user.name "Papa-yoga"
git config --global user.email "ayman500t@gmail.com"

# عرض الإعدادات للتأكد
echo ""
echo "✅ الإعدادات الحالية:"
git config --global --list | grep -E "(user.name|user.email)"

echo ""
echo "📁 التحقق من ملفات المشروع:"
find . -type f -not -path "./.git/*" | head -10
