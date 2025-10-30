#!/bin/bash

echo "✅ التحقق من نجاح رفع المشروع إلى GitHub"
echo "======================================"

echo ""
echo "🔍 التحقق من اتصال GitHub..."
if curl -s https://github.com/Papa-yoga/fastclass-website-project | grep -q "fastclass-website-project"; then
    echo "✅ المستودع موجود على GitHub"
else
    echo "❌ المستودع غير موجود"
    exit 1
fi

echo ""
echo "📊 حالة Git المحلية:"
git status

echo ""
echo "📝 آخر التحديثات:"
git log --oneline -3

echo ""
echo "🌐 روابط المشروع:"
echo "📦 المستودع: https://github.com/Papa-yoga/fastclass-website-project"
echo "📁 الملفات: https://github.com/Papa-yoga/fastclass-website-project/tree/main"
echo "🔄 الرفع: https://github.com/Papa-yoga/fastclass-website-project/commits/main"

echo ""
echo "🔍 التحقق من الملفات الرئيسية:"
if [ -f "index.html" ] && [ -f "admin.html" ]; then
    echo "✅ الملفات الرئيسية موجودة"
    echo "   - index.html ✅"
    echo "   - admin.html ✅"
else
    echo "❌ ملفات رئيسية مفقودة"
fi

echo ""
echo "📋 إحصائيات المشروع:"
echo "   - HTML files: $(find . -name "*.html" | wc -l)"
echo "   - CSS files: $(find . -name "*.css" | wc -l)"
echo "   - JS files: $(find . -name "*.js" | wc -l)"
echo "   - Images: $(find . -name "*.jpg" -o -name "*.png" -o -name "*.svg" | wc -l)"

echo ""
echo "🎮 أدوات التحكم المتاحة:"
ls -la *.sh | grep -E "(remote-control|secure-push|check-)" | awk '{print "   - ./"$9}'

echo ""
echo "🎉 حالة المشروع:"
if git status | grep -q "nothing to commit"; then
    echo "✅ كل شيء محدث ومتزامن مع GitHub"
    echo "🚀 المشروع جاهز للاستخدام!"
else
    echo "⚠️  هناك تغييرات تحتاج حفظ"
    echo "💾 استخدم: ./secure-push.sh"
fi
