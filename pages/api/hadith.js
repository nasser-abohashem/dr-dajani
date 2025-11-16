import { db } from "@/lib/firebase-admin";

export default async function handler(req, res) {
  try {
    const collectionRef = db.collection("hadith");

    // ✅ 1. قراءة جميع الأحاديث
    if (req.method === "GET") {
      const snapshot = await collectionRef.orderBy("id", "asc").get();
      const hadiths = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      return res.status(200).json(hadiths);
    }

    // ✅ 2. إضافة حديث جديد
    if (req.method === "POST") {
      const { title, author, audioUrl } = req.body;
      if (!title || !author || !audioUrl)
        return res.status(400).json({ error: "الحقول المطلوبة غير مكتملة" });

      // إنشاء معرّف تلقائي
      const newDoc = await collectionRef.add({
        title,
        author,
        audioUrl,
        createdAt: new Date().toISOString(),
      });

      // تحديث id داخل المستند نفسه
      await newDoc.update({ id: newDoc.id });

      return res.status(201).json({ message: "تمت إضافة الحديث بنجاح", id: newDoc.id });
    }

    // ✅ 3. تعديل حديث موجود
    if (req.method === "PUT") {
      const { id, title, author, audioUrl } = req.body;
      if (!id) return res.status(400).json({ error: "المعرف مفقود" });

      await collectionRef.doc(id).update({
        title,
        author,
        audioUrl,
        updatedAt: new Date().toISOString(),
      });

      return res.status(200).json({ message: "تم تعديل الحديث بنجاح" });
    }

    // ✅ 4. حذف حديث
    if (req.method === "DELETE") {
      const { id } = req.body;
      if (!id) return res.status(400).json({ error: "المعرف مفقود" });

      await collectionRef.doc(id).delete();
      return res.status(200).json({ message: "تم حذف الحديث بنجاح" });
    }

    return res.status(405).json({ error: "الطريقة غير مدعومة" });
  } catch (error) {
    console.error("🔥 API Error:", error);
    res.status(500).json({ error: "حدث خطأ في السيرفر", details: error.message });
  }
}
