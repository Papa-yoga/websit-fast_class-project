// إصلاح نظام التنقل والروابط
document.addEventListener('DOMContentLoaded', function() {
    // إصلاح روابط الاستعراض
    const browseButtons = document.querySelectorAll('.btn-link, .btn-primary, .btn-secondary');
    browseButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const target = this.getAttribute('href');
            
            if (target === '#services') {
                // الانتقال إلى قسم السيارات
                document.getElementById('services').scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            } else if (target === '#about') {
                // الانتقال إلى قسم من نحن
                document.getElementById('about').scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            } else if (target === '#financing') {
                // الانتقال إلى قسم التمويل
                document.getElementById('financing').scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            } else {
                // إذا كان الرابط لا يشير إلى قسم، افتح صفحة جديدة
                window.open(target, '_blank');
            }
        });
    });

    // إصلاح روابط استعراض الموديلات
    const modelLinks = document.querySelectorAll('a[href="#"]');
    modelLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            // عرض رسالة توضح أن هذه خدمة قادمة
            showComingSoonMessage();
        });
    });

    // إصلاح أزرار التقديم في قسم التمويل
    const applyButtons = document.querySelectorAll('.btn-apply');
    applyButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const buttonText = this.textContent.trim();
            
            if (buttonText.includes('تقديم طلب')) {
                showApplicationForm('تمويل');
            } else if (buttonText.includes('طلب تقييم')) {
                showApplicationForm('تقييم مقايضة');
            }
        });
    });
});

function showComingSoonMessage() {
    // إنشاء نافذة تنبيه أنيقة
    const message = `
    🚗 خدمة قريباً 🚗
    
    نعمل على إضافة كتالوج السيارات الكامل
    يمكنك التواصل معنا للاستفسار عن الموديلات المتاحة
    
    📞 +968 1234 5678
    ✉️ info@fastclasscars.com
    `;
    alert(message);
}

function showApplicationForm(type) {
    const formHTML = `
    <div style="text-align: right; direction: rtl; font-family: Tajawal;">
        <h3>📋 نموذج ${type}</h3>
        <p>سيتم التواصل معك خلال 24 ساعة</p>
        <div style="margin: 10px 0;">
            <input type="text" placeholder="الاسم الكامل" style="width: 100%; padding: 8px; margin: 5px 0; border: 1px solid #ddd; border-radius: 5px;">
        </div>
        <div style="margin: 10px 0;">
            <input type="tel" placeholder="رقم الهاتف" style="width: 100%; padding: 8px; margin: 5px 0; border: 1px solid #ddd; border-radius: 5px;">
        </div>
        <div style="margin: 10px 0;">
            <input type="email" placeholder="البريد الإلكتروني" style="width: 100%; padding: 8px; margin: 5px 0; border: 1px solid #ddd; border-radius: 5px;">
        </div>
        <button onclick="this.parentElement.parentElement.close()" style="background: #007bff; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; margin-top: 10px;">إرسال الطلب</button>
    </div>
    `;
    
    // في بيئة حقيقية، يمكن استبدال هذا بنموذج حقيقي
    alert(`نموذج ${type} - سيتم فتح نموذج الاتصال قريباً`);
}
