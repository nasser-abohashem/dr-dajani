const express = require("express");
const admin = require("firebase-admin");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

// 1️⃣ ربط Firebase Admin بمفتاح مشروع flower-nasser
const serviceAccount = require("./flower-nasser-firebase-adminsdk.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  storageBucket: "flower-nasser.appspot.com" // اسم الباكت في مشروع flower-nasser
});

const bucket = admin.storage().bucket();

// 2️⃣ API لجلب رابط ملف
app.get("/file/:filename", async (req, res) => {
  const filename = req.params.filename;

  try {
    const file = bucket.file(filename);

    // إنشاء رابط مؤقت للتحميل
    const [url] = await file.getSignedUrl({
      action: "read",
      expires: Date.now() + 1000 * 60 * 60, // رابط صالح ساعة واحدة
    });

    res.json({ url });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "File not found or access error" });
  }
});

// 3️⃣ تشغيل السيرفر
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
