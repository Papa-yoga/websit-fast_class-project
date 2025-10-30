#!/bin/bash

echo "🎮 أدوات التحكم في المشروع عن بعد"
echo "================================"

case "$1" in
    "status")
        echo "📊 حالة المشروع:"
        git status
        ;;
        
    "update")
        echo "🔄 تحديث المشروع من GitHub..."
        git pull origin main
        ;;
        
    "commit")
        echo "💾 حفظ التغييرات..."
        git add .
        git commit -m "${2:-تحديثات جديدة}"
        git push origin main
        ;;
        
    "log")
        echo "📋 سجل التغييرات..."
        git log --oneline -10
        ;;
        
    "remote")
        echo "🌐 روابط المشروع:"
        echo "• المستودع: https://github.com/Papa-yoga/fastclass-website-project"
        echo "• الملفات: https://github.com/Papa-yoga/fastclass-website-project/tree/main"
        ;;
        
    "setup")
        echo "🔧 الإعدادات الحالية:"
        git config --global --list | grep -E "(user.name|user.email)"
        ;;
        
    *)
        echo "استخدام: $0 {status|update|commit|log|remote|setup}"
        echo ""
        echo "الأوامر:"
        echo "  status   - عرض حالة المشروع"
        echo "  update   - تحديث من GitHub"
        echo "  commit   - حفظ وتحديث التغييرات"
        echo "  log      - سجل التغييرات"
        echo "  remote   - روابط المشروع"
        echo "  setup    - الإعدادات الحالية"
        ;;
esac
