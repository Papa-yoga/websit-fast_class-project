#!/bin/bash

echo "🔧 أدوات صيانة موقع FAST CLASS CARS"
echo "===================================="

case "$1" in
    "build")
        echo "بناء الموقع..."
        ./build-site.sh
        ;;
    "update-section")
        if [ -z "$2" ]; then
            echo "يرجى تحديد القسم: hero, services, financing, about, reviews"
        else
            echo "تحديث قسم: $2"
            ./build-site.sh
        fi
        ;;
    "backup")
        echo "إنشاء نسخة احتياطية..."
        tar -czf backup-$(date +%Y%m%d-%H%M%S).tar.gz components/ css/ js/ *.html
        echo "✅ تم إنشاء النسخة الاحتياطية"
        ;;
    "deploy")
        echo "نشر الموقع..."
        # هنا يمكن إضافة أوامر النشر
        echo "✅ جاهز للنشر"
        ;;
    *)
        echo "استخدام: $0 {build|update-section|backup|deploy}"
        echo ""
        echo "الأوامر المتاحة:"
        echo "  build          - بناء الموقع من المكونات"
        echo "  update-section - تحديث قسم معين وإعادة البناء"
        echo "  backup         - إنشاء نسخة احتياطية"
        echo "  deploy         - نشر الموقع"
        ;;
esac
