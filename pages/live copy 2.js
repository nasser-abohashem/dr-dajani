import { useState, useEffect } from "react";
import { db } from "../firebaseConfig";
import { doc, getDoc } from "firebase/firestore";

export default function LivePage() {
  const [liveLink, setLiveLink] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchLiveLink() {
      try {
        const docRef = doc(db, "live", "currentLive"); // نفس الدوكمنت اللي حفظناه في الأدمن
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const url = docSnap.data().url || "";
          setLiveLink(url);
        }
      } catch (err) {
        console.error("فشل جلب رابط البث:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchLiveLink();
  }, []);

  if (loading) return <p style={{ textAlign: "center" }}>جاري تحميل البث المباشر...</p>;

  return (
    <div className="container my-4">
      <div className="text-center my-4">
        <h2 style={{ fontWeight: 700, fontSize: "2rem", color: "#1a237e" }}>
          البث المباشر لدرس فضيلة الشيخ/ أ.د. حمود بن محسن الدعجاني
        </h2>
      </div>

      {liveLink ? (
        <div style={{ position: "relative", paddingBottom: "56.25%", height: 0, overflow: "hidden" }}>
          <iframe
            src={liveLink}
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
            frameBorder="0"
            allowFullScreen
            title="Live Stream"
          ></iframe>
        </div>
      ) : (
        <p style={{ textAlign: "center", color: "red" }}>لا يوجد بث مباشر حالياً</p>
      )}
    </div>
  );
}
