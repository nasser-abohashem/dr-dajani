import { db } from "@/lib/firebase-admin"; // تأكد من المسار الصحيح لـ firebase-admin.js

export default async function handler(req, res) {
  const collection = db.collection("books");

  try {
    switch (req.method) {
      case "GET": {
        const snapshot = await collection.get();
        const books = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        return res.status(200).json(books);
      }

      case "POST": {
        const { title, author, description, pdf } = req.body;
        const newDoc = await collection.add({ title, author, description, pdf });
        return res.status(201).json({ id: newDoc.id });
      }

      case "PUT": {
        const { id, title, author, description, pdf } = req.body;
        if (!id) return res.status(400).json({ error: "Book ID is required" });
        await collection.doc(id).update({ title, author, description, pdf });
        return res.status(200).json({ success: true });
      }

      case "DELETE": {
        const { id } = req.body;
        if (!id) return res.status(400).json({ error: "Book ID is required" });
        await collection.doc(id).delete();
        return res.status(200).json({ success: true });
      }

      default:
        return res.status(405).json({ error: "Method Not Allowed" });
    }
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: error.message });
  }
}
