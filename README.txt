درر الكلام - النسخة الكاملة المطوّرة
===================================

المحتويات:
1. index.html  -> الواجهة الرئيسية للموقع (عرض المنشورات المنشورة فقط، بحث، تصفية حسب التصنيف، زر نسخ النص، متجاوب مع الموبايل).
2. admin.html  -> لوحة الإدارة المطوّرة (دخول Firebase Auth، إحصائيات، ألوان قابلة للتبديل، إضافة/تعديل/حذف، ضغط الصور + دعم Cloudinary/ImgBB).

قواعد Firestore المطلوبة (Firebase Console -> Firestore Database -> Rules):
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /posts/{postId} {
      allow read: if resource.data.status == 'published' || (request.auth != null && request.auth.uid == 'hcj34zCLARXb4F2n0ZYNzk9Ustx2');
      allow write: if request.auth != null && request.auth.uid == 'hcj34zCLARXb4F2n0ZYNzk9Ustx2';
    }
  }
}

ملاحظة رفع الصور:
- لتفعيل رفع الصور الخارجي بدون استهلاك مساحة Firestore، عدّل UPLOAD_CONFIG في admin.html:
  * لـ Cloudinary: ضع provider: 'cloudinary' مع cloudinaryCloudName و cloudinaryUploadPreset.
  * لـ ImgBB: ضع provider: 'imgbb' مع imgbbApiKey.
  * إذا بقي provider: 'none' سيتم ضغط الصورة وحفظها داخل Firestore.
