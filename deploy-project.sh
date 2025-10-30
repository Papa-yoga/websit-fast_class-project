#!/bin/bash

echo "🚀 رفع مشروع FAST CLASS CARS إلى GitHub..."
echo "========================================"

# تأكد من أننا في المسار الصحيح
echo "📂 المسار الحالي: $(pwd)"

# التحقق من وجود ملفات المشروع
if [ ! -f "index.html" ] || [ ! -f "admin.html" ]; then
    echo "❌ لم يتم العثور على ملفات المشروع الرئيسية"
    echo "⚠️  تأكد من أنك في مجلد المشروع الصحيح"
    exit 1
fi

# تهيئة مستودع Git
echo "1. 🔄 تهيئة مستودع Git..."
git init

# إضافة جميع الملفات
echo "2. 📁 إضافة الملفات..."
git add .

# عمل commit
echo "3. 💾 حفظ التغييرات..."
git commit -m "🚀 الإصدار الأول - موقع FAST CLASS CARS المتكامل

• واجهة عربية متكاملة (RTL)
• نظام سيارات متقدم مع تصفية
• حاسبة تمويل ذكية (1-12 سنة) 
• لوحة إدارة متكاملة
• تصميم متجاوب لجميع الأجهزة"

# إضافة remote origin باسم المستودع الجديد
echo "4. 🔗 ربط مع مستودع GitHub..."
git remote add origin https://github.com/Papa-yoga/fastclass-website-project.git

# تغيير اسم الفرع الرئيسي
echo "5. 🌿 إعداد الفرع الرئيسي..."
git branch -M main

# رفع المشروع
echo "6. 📤 رفع المشروع إلى GitHub..."
echo ""
echo "⏳ جاري الرفع..."
echo "📝 عندما يطلب منك:"
echo "   - Username: أدخل 'Papa-yoga'"
echo "   - Password: أدخل كلمة مرور GitHub يدوياً"
echo ""

git push -u origin main

# التحقق من النتيجة
if [ $? -eq 0 ]; then
    echo ""
    echo "🎉 تم رفع المشروع بنجاح!"
    echo "🌐 المستودع: https://github.com/Papa-yoga/fastclass-website-project"
    echo ""
    echo "✅ يمكنك الآن:"
    echo "   - التعديل على الملفات محلياً"
    echo "   - استخدام 'git add . && git commit -m \"وصف\" && git push'"
    echo "   - الوصول للمستودع من أي مكان"
else
    echo ""
    echo "❌ حدث خطأ أثناء الرفع"
    echo "🔧 الحلول المقترحة:"
    echo "   1. تأكد من اتصال الإنترنت"
    echo "   2. تأكد من صحة كلمة المرور"
    echo "   3. تأكد من إنشاء المستودع على GitHub"
fi
