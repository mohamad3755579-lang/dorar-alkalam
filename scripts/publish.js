import admin from "firebase-admin";

const serviceAccount = JSON.parse(
  process.env.FIREBASE_SERVICE_ACCOUNT
);

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

const posts = [
  {
    title: "حكمة اليوم",
    content: "لا تقارن بدايتك بنهاية طريق غيرك، فلكل إنسان رحلته ووقته.",
    category: "حكمة"
  },
  {
    title: "خاطرة اليوم",
    content: "بعض الأشياء الجميلة تأتي بهدوء، كأنها تعرف أن القلب يحتاج إلى الطمأنينة.",
    category: "خاطرة"
  },
  {
    title: "اقتباس اليوم",
    content: "ازرع أثراً طيباً أينما مررت، فالأثر الجميل لا ينساه الناس.",
    category: "اقتباس"
  },
  {
    title: "حكمة من الحياة",
    content: "ليس كل تأخير خسارة، أحياناً يكون التأخير حماية لا نعرفها.",
    category: "حكمة"
  },
  {
    title: "رسالة أمل",
    content: "مهما طال الليل، يبقى في الصباح فرصة جديدة لبداية أجمل.",
    category: "خاطرة"
  },
  {
    title: "من فن الحياة",
    content: "تعلّم أن تختار معاركك، فراحة بالك أثمن من إثبات أنك على حق.",
    category: "اقتباس"
  }
];

const now = new Date();
const date = now.toISOString().slice(0, 10);
const hour = now.getUTCHours();

const slot =
  hour < 9 ? "05" :
  hour < 15 ? "11" : "17";

const slotKey = `${date}-${slot}`;

const runRef = db.collection("automationRuns").doc(slotKey);
const runDoc = await runRef.get();

if (runDoc.exists) {
  console.log("تم النشر مسبقاً لهذه الفترة:", slotKey);
  process.exit(0);
}

const dayNumber = Math.floor(now.getTime() / 86400000);
const slotNumber = slot === "05" ? 0 : slot === "11" ? 1 : 2;
const post = posts[(dayNumber + slotNumber) % posts.length];

await db.collection("posts").add({
  title: post.title,
  content: post.content,
  category: post.category,
  status: "published",
  autoPublished: true,
  autoSlot: slotKey,
  createdAt: admin.firestore.FieldValue.serverTimestamp(),
  updatedAt: admin.firestore.FieldValue.serverTimestamp()
});

await runRef.set({
  published: true,
  createdAt: admin.firestore.FieldValue.serverTimestamp()
});

console.log("تم نشر المنشور بنجاح:", post.title);
