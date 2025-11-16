import { useState, useEffect } from "react";
import { db } from "../../firebaseConfig";
import { doc, getDoc, setDoc } from "firebase/firestore";
import AdminBackButton from "@/components/AdminBackButton";

export default function LivePage() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function fetchLiveLink() {
      try {
        const docRef = doc(db, "live", "currentLive");
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setUrl(docSnap.data().url || "");
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchLiveLink();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setMessage("");
    try {
      await setDoc(doc(db, "live", "currentLive"), { url });
      setMessage("تم تحديث رابط البث المباشر بنجاح ✅");
    } catch (err) {
      console.error(err);
      setMessage("حدث خطأ أثناء الحفظ ❌");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p style={{ textAlign: "center" }}>جاري تحميل بيانات البث...</p>;

  return (
    <div style={{ maxWidth: 600, margin: "20px auto", padding: 20, direction: "rtl" }}>
      {/* زر الرجوع */}
      <AdminBackButton />
      <h2 style={{ textAlign: "center", marginBottom: 20 }}>إدارة البث المباشر</h2>

      <label>رابط البث المباشر:</label>
      <input
        type="text"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        style={{ width: "100%", padding: 8, margin: "10px 0" }}
        placeholder="أدخل رابط البث المباشر هنا"
      />

      <button
        onClick={handleSave}
        disabled={saving}
        style={{
          padding: "10px 20px",
          backgroundColor: "#28a745",
          color: "#fff",
          border: "none",
          borderRadius: 5,
          cursor: "pointer",
        }}
      >
        {saving ? "جاري الحفظ..." : "حفظ"}
      </button>

      {message && <p style={{ marginTop: 10 }}>{message}</p>}
    </div>
  );
}
