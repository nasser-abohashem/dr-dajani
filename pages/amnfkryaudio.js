// pages/amnfkryaudio.js
import { useState, useEffect } from "react";
import { db } from "../firebaseConfig";
import { collection, getDocs } from "firebase/firestore";
import AudioPlayer from "../components/AudioPlayer"; // مكون الصوت الكامل

export default function AmnfkryAudio() {
  const [lessons, setLessons] = useState([]);

  useEffect(() => {
    async function fetchLessons() {
      try {
        // 1️⃣ جلب بيانات الصوتيات من Firestore
        const querySnapshot = await getDocs(collection(db, "amnfkryaudio"));
        const lessonsData = querySnapshot.docs.map(doc => doc.data());

        setLessons(lessonsData);
      } catch (err) {
        console.error("فشل تحميل البيانات", err);
      }
    }

    fetchLessons();
  }, []);

  return (
    <div style={{ maxWidth: 900, margin: "20px auto", padding: 20, direction: "rtl" }}>
      <h1 style={{ textAlign: "center", color: "green", fontWeight: "bold", marginBottom: "20px" }}>
        الأمن الفكري
      </h1>

      {lessons.length === 0 && <p style={{ textAlign: "center" }}>جاري التحميل...</p>}

      {lessons.map(({ id, title, author, audioUrl }) => (
        <div
          key={id}
          style={{
            border: "1px solid #004085",
            borderRadius: 10,
            marginBottom: 20,
            padding: 15,
            backgroundColor: "#e9f2ff",
            boxShadow: "2px 2px 10px rgba(0,0,0,0.1)"
          }}
        >
          <h2 style={{ color: "#007bff", textAlign: "center", fontWeight: "bold" }}>{title}</h2>
          {author && <p style={{ textAlign: "center", color: "#28a745", fontWeight: "bold" }}>{author}</p>}
          
          {/* استخدام مكون الصوت الكامل */}
          {audioUrl && <AudioPlayer audioUrl={audioUrl} title={title} description={author} />}
        </div>
      ))}
    </div>
  );
}
