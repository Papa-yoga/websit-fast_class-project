#!/bin/bash

echo "✅ التحقق من إعدادات المصادقة..."
echo "==============================="

echo ""
echo "🌐 إعدادات الـ Remote:"
git remote -v

echo ""
echo "🔐 طريقة المصادقة الحالية:"
if git remote -v | grep -q "https"; then
    echo "📧 استخدام HTTPS (مطلوب Token)"
    echo "🔗 الرمز: https://github.com/settings/tokens"
else
    echo "🔑 استخدام SSH (مطلوب إضافة المفتاح)"
    echo "🔗 المفاتيح: https://github.com/settings/keys"
fi

echo ""
echo "📋 الخطوات التالية:"
echo "1. اختر إما HTTPS (أسهل) أو SSH (أكثر أماناً)"
echo "2. اتبع الإرشادات أعلاه"
echo "3. جرب الرفع مرة أخرى"
