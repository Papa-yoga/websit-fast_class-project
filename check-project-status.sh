#!/bin/bash

echo "🔍 فحص حالة مشروع FAST CLASS CARS..."
echo "==================================="

echo ""
echo "📂 الموقع الحالي: $(pwd)"
echo "📁 محتويات المجلد:"
ls -la

echo ""
echo "🌐 حالة Git في المشروع:"
if [ -d ".git" ]; then
    git status
    git remote -v
    echo ""
    echo "📝 آخر commit:"
    git log --oneline -3
else
    echo "❌ ليس مستودع Git بعد"
fi

echo ""
echo "🔗 التحقق من المستودع على GitHub:"
curl -s -I https://github.com/Papa-yoga/fastclass-website-project | head -1
