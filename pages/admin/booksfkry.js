import { useState, useEffect } from "react";
import { db, storage } from "../../firebaseConfig"; // المسار الصحيح حسب موقع الملف
import { collection, getDocs, addDoc, updateDoc, doc, deleteDoc } from "firebase/firestore";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import AdminBackButton from "@/components/AdminBackButton";

export default function BooksAdmin() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ id: "", title: "", author: "", description: "", pdf: "" });
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  // ✅ جلب الكتب مباشرة من Firestore
  const fetchBooks = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "booksfkry"));
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setBooks(data);
    } catch (err) {
      console.error("فشل تحميل الكتب من Firebase:", err);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ رفع ملف PDF إلى Firebase Storage
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const storageRef = ref(storage, `books/${file.name}`);
    const uploadTask = uploadBytesResumable(storageRef, file);

    setUploading(true);
    uploadTask.on(
      "state_changed",
      (snapshot) => {
        const prog = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setProgress(Math.round(prog));
      },
      (error) => {
        console.error("Upload error:", error);
        setUploading(false);
      },
      async () => {
        const url = await getDownloadURL(uploadTask.snapshot.ref);
        setForm((prev) => ({ ...prev, pdf: url }));
        setUploading(false);
      }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (form.id) {
        const docRef = doc(db, "booksfkry", form.id);
        await updateDoc(docRef, {
          title: form.title,
          author: form.author,
          description: form.description,
          pdf: form.pdf || "",
        });
      } else {
        await addDoc(collection(db, "booksfkry"), {
          title: form.title,
          author: form.author,
          description: form.description,
          pdf: form.pdf || "",
        });
      }

      setForm({ id: "", title: "", author: "", description: "", pdf: "" });
      fetchBooks();
    } catch (err) {
      console.error("خطأ أثناء الحفظ:", err);
    }

    setLoading(false);
  };

  const handleEdit = (book) => {
    setForm(book);
  };

  const handleDelete = async (id) => {
    if (confirm("هل تريد حذف هذا الكتاب؟")) {
      try {
        await deleteDoc(doc(db, "booksfkry", id));
        fetchBooks();
      } catch (err) {
        console.error("خطأ أثناء الحذف:", err);
      }
    }
  };

  return (
    <div style={{ padding: "20px", direction: "rtl" }}>
      <AdminBackButton />
      <h2>📚 إدارة كتب الأمن الفكري</h2>

      <form onSubmit={handleSubmit} style={{ background: "#eef", padding: "15px", borderRadius: "8px" }}>
        <input name="title" placeholder="العنوان" value={form.title} onChange={handleChange} required />
        <input name="author" placeholder="المؤلف" value={form.author} onChange={handleChange} required />
        <textarea name="description" placeholder="الوصف" value={form.description} onChange={handleChange} required />

        <div style={{ margin: "10px 0" }}>
          <label>📄 اختر ملف PDF:</label><br />
          <input type="file" accept="application/pdf" onChange={handleFileUpload} />
          {uploading && <p>جاري الرفع: {progress}%</p>}
          {form.pdf && (
            <a href={form.pdf} target="_blank" rel="noreferrer">
              ✅ تم رفع الملف - اضغط للعرض
            </a>
          )}
        </div>

        <button type="submit" disabled={loading || uploading}>
          {form.id ? "💾 تعديل الكتاب" : "➕ إضافة كتاب جديد"}
        </button>
      </form>

      <table border="1" cellPadding="8" style={{ width: "100%", marginTop: "20px", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#004085", color: "white" }}>
            <th>المعرف</th>
            <th>العنوان</th>
            <th>المؤلف</th>
            <th>الوصف</th>
            <th>PDF</th>
            <th>التحكم</th>
          </tr>
        </thead>
        <tbody>
          {books.map((b) => (
            <tr key={b.id}>
              <td>{b.id}</td>
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>{b.description}</td>
              <td>
                {b.pdf && <a href={b.pdf} target="_blank" rel="noreferrer">📄 عرض</a>}
              </td>
              <td>
                <button onClick={() => handleEdit(b)}>✏️ تعديل</button>
                <button onClick={() => handleDelete(b.id)}>🗑️ حذف</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <style jsx>{`
        input, textarea {
          width: 100%;
          margin-bottom: 10px;
          padding: 8px;
          border-radius: 5px;
          border: 1px solid #ccc;
        }
        button {
          margin: 5px;
          padding: 8px 12px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          background-color: #004085;
          color: white;
        }
        button:hover {
          opacity: 0.85;
        }
        table td, table th {
          text-align: center;
        }
      `}</style>
    </div>
  );
}
