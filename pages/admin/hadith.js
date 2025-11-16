import { useState, useEffect } from "react";
import { db, storage } from "../../firebaseConfig"; // عدل المسار حسب موقع الملف
import { collection, getDocs, addDoc, updateDoc, doc, deleteDoc } from "firebase/firestore";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import AdminBackButton from "@/components/AdminBackButton";

export default function HadithAdmin() {
  const [hadiths, setHadiths] = useState([]);
  const [form, setForm] = useState({ id: "", title: "", author: "", audioUrl: "" });
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  // ✅ جلب الأحاديث من Firestore
  const fetchHadiths = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "hadith"));
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setHadiths(data);
    } catch (err) {
      console.error("فشل تحميل الأحاديث من Firebase:", err);
    }
  };

  useEffect(() => {
    fetchHadiths();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ رفع ملف MP3 إلى Firebase Storage
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const storageRef = ref(storage, `hadith/${file.name}`);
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
        setForm((prev) => ({ ...prev, audioUrl: url }));
        setUploading(false);
      }
    );
  };

  // ✅ إضافة أو تعديل الحديث في Firestore
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (form.id) {
        const docRef = doc(db, "hadith", form.id);
        await updateDoc(docRef, {
          title: form.title,
          author: form.author,
          audioUrl: form.audioUrl || "",
        });
      } else {
        await addDoc(collection(db, "hadith"), {
          title: form.title,
          author: form.author,
          audioUrl: form.audioUrl || "",
        });
      }

      setForm({ id: "", title: "", author: "", audioUrl: "" });
      fetchHadiths();
    } catch (err) {
      console.error("خطأ أثناء الحفظ:", err);
    }

    setLoading(false);
  };

  const handleEdit = (h) => {
    setForm(h);
  };

  const handleDelete = async (id) => {
    if (confirm("هل تريد حذف هذا الحديث؟")) {
      try {
        await deleteDoc(doc(db, "hadith", id));
        fetchHadiths();
      } catch (err) {
        console.error("خطأ أثناء الحذف:", err);
      }
    }
  };

  return (
    <div style={{ padding: "20px", direction: "rtl" }}>
      <AdminBackButton />
      <h2>🎧 إدارة الأحاديث الصوتية</h2>

      <form onSubmit={handleSubmit} style={{ background: "#eef", padding: "15px", borderRadius: "8px" }}>
        <input name="title" placeholder="العنوان" value={form.title} onChange={handleChange} required />
        <input name="author" placeholder="الشيخ" value={form.author} onChange={handleChange} required />

        <div style={{ margin: "10px 0" }}>
          <label>🎵 اختر ملف الصوت (MP3):</label><br />
          <input type="file" accept="audio/mpeg" onChange={handleFileUpload} />
          {uploading && <p>جاري الرفع: {progress}%</p>}
          {form.audioUrl && (
            <audio controls style={{ width: "100%", marginTop: "8px" }}>
              <source src={form.audioUrl} type="audio/mpeg" />
              متصفحك لا يدعم تشغيل الصوت
            </audio>
          )}
        </div>

        <button type="submit" disabled={loading || uploading}>
          {form.id ? "💾 تعديل الحديث" : "➕ إضافة حديث جديد"}
        </button>
      </form>

      <table border="1" cellPadding="8" style={{ width: "100%", marginTop: "20px", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#004085", color: "white" }}>
            <th>المعرف</th>
            <th>العنوان</th>
            <th>الشيخ</th>
            <th>الصوت</th>
            <th>التحكم</th>
          </tr>
        </thead>
        <tbody>
          {hadiths.map((h) => (
            <tr key={h.id}>
              <td>{h.id}</td>
              <td>{h.title}</td>
              <td>{h.author}</td>
              <td>
                {h.audioUrl && (
                  <audio controls style={{ width: "180px" }}>
                    <source src={h.audioUrl} type="audio/mpeg" />
                  </audio>
                )}
              </td>
              <td>
                <button onClick={() => handleEdit(h)}>✏️ تعديل</button>
                <button onClick={() => handleDelete(h.id)}>🗑️ حذف</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <style jsx>{`
        input {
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
