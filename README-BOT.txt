بوت النشر التلقائي لموقع درر الكلام (GitHub Actions -> Firestore)
================================================================

محتويات الحزمة:
- package.json
- scripts/publish.js
- scripts/posts.json
- .github/workflows/auto-publish.yml

خطوات التفعيل من الموبايل أو الكمبيوتر:
1. استخرج مفتاح الخدمة (Service Account):
   Firebase Console -> Project settings -> Service accounts -> Generate new private key
   انسخ كامل محتوى ملف JSON الذي سيتم تحميله.

2. أضف المفتاح في أسرار مستودع GitHub (Secrets):
   Repository -> Settings -> Secrets and variables -> Actions -> New repository secret
   - Name: FIREBASE_SERVICE_ACCOUNT_JSON
   - Secret: الصق كامل محتوى ملف JSON.

3. ارفع هذه الملفات بنفس المسارات داخل مستودع GitHub:
   - package.json
   - scripts/publish.js
   - scripts/posts.json
   - .github/workflows/auto-publish.yml

4. لتعديل أو إضافة منشورات جديدة:
   افتح scripts/posts.json وأضف منشوراتك بصيغة:
   {
     "title": "عنوان المنشور",
     "category": "حكمة",
     "iconText": "✦",
     "content": "نص المنشور",
     "imageUrl": "https://... (اختياري)"
   }

5. التشغيل:
   - يعمل تلقائياً كل يوم الساعة 09:00 صباحاً بتوقيت دمشق (06:00 UTC).
   - يمكنك اختباره فوراً من تبويب Actions -> Auto Publish Dorar Al-Kalam -> Run workflow.
