# درر الكلام — نسخة تطوير شاملة

## الملفات
- `index.html`: واجهة الموقع الرئيسية.
- `admin.html`: لوحة إدارة المنشورات.
- `firestore.rules`: قواعد قراءة ونشر المنشورات.
- `storage.rules`: قواعد رفع الصور والأيقونات.

## قبل التشغيل
1. تأكد أن حساب المدير موجود في Firebase Authentication وأن UID هو:
   `hcj34zCLARXb4F2n0ZYNzk9Ustx2`
2. فعّل Firestore Database وFirebase Storage في مشروع Firebase.
3. انشر محتوى `firestore.rules` في Firestore > Rules.
4. انشر محتوى `storage.rules` في Storage > Rules.
5. ارفع `index.html` و`admin.html` إلى جذر مستودع GitHub.
6. تأكد من إعداد GitHub Actions أو آلية النشر الحالية لإرسال الملفات إلى Firebase Hosting.

## ملاحظات
- لا يوجد تسجيل ذاتي للمستخدمين في هذه النسخة؛ لوحة الإدارة للمدير المحدد فقط.
- الصفحة الرئيسية تعرض منشورات مجموعة Firestore المسماة `posts`.
- يدعم المنشور الحقول: `title`, `content`, `category`, `iconText`, `imageUrl`, `imagePath`, `iconUrl`, `iconPath`, `createdAt`, `updatedAt`.
- إذا كان اسم Storage bucket في Firebase مختلفاً، عدّل `storageBucket` في `admin.html` إلى الاسم الظاهر في إعدادات تطبيق الويب في Firebase.
- مفاتيح Firebase Web config ليست بديلاً عن قواعد الحماية. لا تضع service account private key داخل ملفات الموقع.


## التفاعلات (لايك ومشاركة)
- الصفحة الرئيسية فيها إعجاب/إلغاء إعجاب، وعدّاد لحظي من مجموعة `posts/{postId}/likes`.
- كل زائر يحصل على UID مجهول من Firebase Authentication، والقاعدة تسمح له بإعجاب واحد لكل منشور.
- من Firebase Console افتح Authentication > Sign-in method > Anonymous وفعّلها.
- انشر ملف `firestore.rules` المحدّث في Firestore > Rules.
- مشاركة فيسبوك تفتح نافذة Facebook Share باستخدام رابط الصفحة مع معرّف المنشور في الرابط.
- زر المشاركة العام يستخدم نافذة المشاركة في الهاتف إن كانت مدعومة، وإلا ينسخ الرابط.
- ملاحظة: مشاركة فيسبوك تحتاج أن يكون الموقع منشوراً على رابط عام، وقد يحتاج فيسبوك وقتاً لجلب معاينة الرابط.
