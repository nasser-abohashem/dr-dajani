// import { db } from "@/lib/firebase-admin";

// export default async function handler(req, res) {
//   try {
//     const collectionRef = db.collection("mohadrat");

//     if (req.method === "GET") {
//       const snapshot = await collectionRef.orderBy("id", "asc").get();
//       const records = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
//       return res.status(200).json(records);
//     }

//     if (req.method === "POST") {
//       const { title, speaker, audioUrl } = req.body;
//       if (!title || !speaker || !audioUrl)
//         return res.status(400).json({ error: "الحقول مطلوبة" });

//       const newDoc = await collectionRef.add({
//         title,
//         speaker,
//         audioUrl,
//         createdAt: new Date().toISOString(),
//       });

//       await newDoc.update({ id: newDoc.id });
//       return res.status(201).json({ message: "تمت الإضافة بنجاح", id: newDoc.id });
//     }

//     if (req.method === "PUT") {
//       const { id, title, speaker, audioUrl } = req.body;
//       if (!id) return res.status(400).json({ error: "المعرف مفقود" });

//       await collectionRef.doc(id).update({
//         title,
//         speaker,
//         audioUrl,
//         updatedAt: new Date().toISOString(),
//       });
//       return res.status(200).json({ message: "تم التعديل بنجاح" });
//     }

//     if (req.method === "DELETE") {
//       const { id } = req.body;
//       if (!id) return res.status(400).json({ error: "المعرف مفقود" });

//       await collectionRef.doc(id).delete();
//       return res.status(200).json({ message: "تم الحذف بنجاح" });
//     }

//     return res.status(405).json({ error: "الطريقة غير مدعومة" });
//   } catch (error) {
//     console.error("🔥 API Error:", error);
//     res.status(500).json({ error: "حدث خطأ في السيرفر", details: error.message });
//   }
// }
// ==========================
export default function handler(req, res) {
  res.status(200).json({ message: "✅ mohadrat API يعمل بنجاح" });
}
