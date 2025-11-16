import { useState, useEffect } from "react";
import { db, storage } from "../../firebaseConfig"; // مسار صحيح للأدمن
import { collection, getDocs, addDoc, updateDoc, doc, deleteDoc } from "firebase/firestore";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import AdminBackButton from "@/components/AdminBackButton";

export default function MohadratAdmin() {
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({ id: "", title: "", speaker: "", audioUrl: "" });
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  // ✅ جلب البيانات من Firestore مباشرة
  const fetchRecords = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "mohadrat"));
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setRecords(data);
    } catch (err) {
      console.error("فشل تحميل البيانات من Firebase:", err);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ رفع ملف الصوت إلى Firebase Storage
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const storageRef = ref(storage, `mohadrat/${file.name}`);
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (form.id) {
        const docRef = doc(db, "mohadrat", form.id);
        await updateDoc(docRef, {
          title: form.title,
          speaker: form.speaker,
          audioUrl: form.audioUrl || "",
        });
      } else {
        await addDoc(collection(db, "mohadrat"), {
          title: form.title,
          speaker: form.speaker,
          audioUrl: form.audioUrl || "",
        });
      }

      setForm({ id: "", title: "", speaker: "", audioUrl: "" });
      fetchRecords();
    } catch (err) {
      console.error("خطأ أثناء الحفظ:", err);
    }

    setLoading(false);
  };

  const handleEdit = (item) => {
    setForm(item);
  };

  const handleDelete = async (id) => {
    if (confirm("هل تريد حذف هذه المحاضرة؟")) {
      try {
        await deleteDoc(doc(db, "mohadrat", id));
        fetchRecords();
      } catch (err) {
        console.error("خطأ أثناء الحذف:", err);
      }
    }
  };

  return (
    <div style={{ padding: "20px", direction: "rtl" }}>
      <AdminBackButton />
      <h2>🎙️ إدارة المحاضرات</h2>

      {/* نموذج الإضافة / التعديل */}
      <form onSubmit={handleSubmit} style={{ background: "#eef", padding: "15px", borderRadius: "8px" }}>
        <input name="title" placeholder="عنوان المحاضرة" value={form.title} onChange={handleChange} required />
        <input name="speaker" placeholder="اسم المحاضر" value={form.speaker} onChange={handleChange} required />

        {/* رفع ملف صوت */}
        <div style={{ margin: "10px 0" }}>
          <label>🎧 اختر ملف صوتي:</label><br />
          <input type="file" accept="audio/*" onChange={handleFileUpload} />
          {uploading && <p>جاري الرفع: {progress}%</p>}
          {form.audioUrl && (
            <a href={form.audioUrl} target="_blank" rel="noreferrer">
              ✅ تم رفع الملف - اضغط للاستماع
            </a>
          )}
        </div>

        <button type="submit" disabled={loading || uploading}>
          {form.id ? "💾 تعديل المحاضرة" : "➕ إضافة محاضرة جديدة"}
        </button>
      </form>

      {/* قائمة المحاضرات */}
      <table border="1" cellPadding="8" style={{ width: "100%", marginTop: "20px", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#004085", color: "white" }}>
            <th>العنوان</th>
            <th>المحاضر</th>
            <th>الملف الصوتي</th>
            <th>التحكم</th>
          </tr>
        </thead>
        <tbody>
          {records.map((r) => (
            <tr key={r.id}>
              <td>{r.title}</td>
              <td>{r.speaker}</td>
              <td>
                {r.audioUrl && <audio controls src={r.audioUrl} style={{ width: "200px" }} />}
              </td>
              <td>
                <button onClick={() => handleEdit(r)}>✏️ تعديل</button>
                <button onClick={() => handleDelete(r.id)}>🗑️ حذف</button>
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
