#!/bin/bash

echo "🏗️ بناء الموقع من المكونات..."

# إنشاء index.html جديد
cat > index-new.html << 'HTML'
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="FAST CLASS CARS - النخبة في عالم السيارات الفاخرة في سلطنة عمان">
    <title>FAST CLASS CARS - النخبة في عالم السيارات</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700;800;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/styles.css">
    <link rel="stylesheet" href="css/responsive.css">
</head>
<body>
HTML

# إضافة شاشة التحميل
cat components/partials/loading.html >> index-new.html

# إضافة الرأس
cat components/partials/header.html >> index-new.html

# إضافة المحتوى الرئيسي
echo '<main>' >> index-new.html

# إضافة جميع الأقسام بالترتيب
cat components/sections/hero.html >> index-new.html
cat components/sections/services.html >> index-new.html
cat components/sections/financing.html >> index-new.html
cat components/sections/about.html >> index-new.html
cat components/sections/reviews.html >> index-new.html

echo '</main>' >> index-new.html

# إضافة الفوتر
cat components/partials/footer.html >> index-new.html

# إضافة JavaScript
cat >> index-new.html << 'HTML'
    <script src="js/script.js"></script>
</body>
</html>
HTML

# استبدال الملف القديم
mv index-new.html index.html

echo "✅ تم بناء الموقع بنجاح!"
echo "📁 المكونات المستخدمة:"
echo "   - components/partials/header.html"
echo "   - components/partials/loading.html" 
echo "   - components/partials/footer.html"
echo "   - components/sections/hero.html"
echo "   - components/sections/services.html"
echo "   - components/sections/financing.html"
echo "   - components/sections/about.html"
echo "   - components/sections/reviews.html"
