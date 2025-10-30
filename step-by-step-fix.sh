#!/bin/bash

echo "🔧 الإصلاح خطوة بخطوة..."
echo "======================="

echo "1. حذف الملفات التي تحتوي على التوكن..."
rm -f auto-create-repo.sh debug-steps.sh final-push.sh github-auth-fix.sh store-token.sh

echo "2. التحقق من الملفات المتبقية..."
ls -la *.sh

echo "3. إضافة الملفات الآمنة فقط..."
git add .

echo "4. إعادة كتابة الـ commit..."
git commit --amend -m "🚀 الإصدار النهائي الآمن - موقع FAST CLASS CARS

• واجهة عربية متكاملة (RTL)
• نظام سيارات متقدم مع تصفية  
• حاسبة تمويل ذكية (1-12 سنة)
• لوحة إدارة متكاملة
• تصميم متجاوب لجميع الأجهزة
• إزالة كافة البيانات الحساسة"

echo "5. الرفع بالقوة..."
read -s -p "أدخل التوكن: " token
echo ""
git push https://Papa-yoga:$token@github.com/Papa-yoga/fastclass-website-project.git main --force

unset token
