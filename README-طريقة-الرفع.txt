درر الكلام — ملفات الموقع الكاملة

محتويات المجلد:
- index.html: الصفحة الرئيسية المطوّرة.
- admin.html: لوحة إدارة المنشورات.
- firebase.json و .firebaserc: إعدادات Firebase Hosting للمشروع الصحيح.
- firestore.rules: قواعد المنشورات والإعجابات.
- storage.rules: قواعد رفع الصور والأيقونات.
- 404.html: صفحة الخطأ.

الرفع عبر GitHub:
1) افتح مستودع dorar-alkalam.
2) ارفع الملفات إلى جذر المستودع (Root) وليس داخل مجلد فرعي.
3) تأكد أن الأسماء بالضبط: index.html و admin.html بدون مسافات.
4) لا ترفع أي ملف Service Account أو private key إلى GitHub.

إعدادات Firebase المطلوبة:
- Authentication: فعّل Email/Password للمدير و Anonymous للإعجابات.
- Firestore: أنشئ قاعدة البيانات وانشر محتوى firestore.rules من تبويب Rules.
- Storage: فعّل Storage وانشر محتوى storage.rules من تبويب Rules.
- لوحة الإدارة محمية بمعرّف المدير المحدد داخل admin.html، ولا يوجد تسجيل أدمن ذاتي.

مهم:
- ملفات إعداد Firebase للويب موجودة داخل الصفحات. هذه ليست مفاتيح Service Account.
- لا تغيّر UID المدير إلا إذا أنشأت حساباً جديداً وتأكدت من UID الصحيح.
- بعد رفع الملفات، يجب أن تنجح عملية النشر إلى Firebase Hosting حتى تظهر التغييرات على الموقع.
