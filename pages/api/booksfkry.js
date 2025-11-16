import { db } from "@/lib/firebase-admin";

export default async function handler(req, res) {
  const collectionRef = db.collection("booksfkry");

  try {
    // ✅ عرض جميع الكتب
    if (req.method === "GET") {
      const snapshot = await collectionRef.get();
      const books = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      return res.status(200).json(books);
    }

    // ✅ إضافة كتاب جديد (ID تلقائي)
    if (req.method === "POST") {
      const { title, author, description, pdf } = req.body;
      if (!title || !author || !description || !pdf) {
        return res.status(400).json({ error: "الرجاء تعبئة جميع الحقول" });
      }

      const newDoc = await collectionRef.add({
        title,
        author,
        description,
        pdf,
        createdAt: new Date().toISOString(),
      });

      return res.status(201).json({ id: newDoc.id, message: "تمت الإضافة بنجاح ✅" });
    }

    // ✅ تعديل كتاب موجود
    if (req.method === "PUT") {
      const { id, ...data } = req.body;
      if (!id) return res.status(400).json({ error: "معرّف الكتاب مفقود" });

      await collectionRef.doc(id).update({
        ...data,
        updatedAt: new Date().toISOString(),
      });

      return res.status(200).json({ message: "تم التعديل بنجاح ✅" });
    }

    // ✅ حذف كتاب
    if (req.method === "DELETE") {
      const { id } = req.body;
      if (!id) return res.status(400).json({ error: "معرّف الكتاب مفقود" });

      await collectionRef.doc(id).delete();
      return res.status(200).json({ message: "تم الحذف بنجاح ✅" });
    }

    // ❌ طريقة غير مدعومة
    return res.status(405).json({ error: "الطريقة غير مدعومة" });
  } catch (err) {
    console.error("خطأ في booksfkry API:", err);
    return res.status(500).json({ error: "حدث خطأ في الخادم" });
  }
}
