// import { useState, useEffect } from "react";

// export default function LivePage() {
//   const [liveLink, setLiveLink] = useState("");
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetch("/api/live")
//       .then(res => res.json())
//       .then(data => {
//         if (data.success) setLiveLink(data.liveLink);
//         setLoading(false);
//       });
//   }, []);

//   if (loading) return <p>جاري تحميل البث المباشر...</p>;

//   return (
//     <div style={{ textAlign: "center", padding: 20 }}>
//       <h2
//     className="mb-2"
//     style={{
//       fontFamily: "'Tajawal', sans-serif", // مثال على خط عربي جميل
//       fontWeight: "700",
//       fontSize: "2rem",
//       color: "#1a237e" // أزرق غامق
//     }}
//   >
//     البث المباشر لدرس فضيلة الشيخ/ أ.د. حمود بن محسن الدعجاني
//   </h2>

//       {liveLink ? (
        
//         <iframe
//           src={liveLink}
//           width="800"
//           height="450"
//           frameBorder="0"
//           allowFullScreen
//           title="Live Stream"
//         ></iframe>
//       ) : (
//         <p>لا يوجد بث مباشر حالياً</p>
//       )}
//     </div>
//   );
// }

// ==================================
// pages/live.js
// pages/live-buttons.js
// export default function LiveButtons() {
//   // ضع هنا روابطك مباشرة
//   const normalLink = "https://example.com/live.mp4"; 
//   const xLink = "https://x.com/i/broadcasts/1YpJkkdvAAwJj";

//   return (
//     <div style={{ maxWidth: "600px", margin: "50px auto", textAlign: "center" }}>
//       <h2 style={{ color: "#1a237e", marginBottom: "30px" }}>
//         البث المباشر لدرس فضيلة الشيخ/ أ.د. حمود بن محسن الدعجاني
//       </h2>

//       {/* الزر الأول للبث العادي */}
//       <a
//         href={normalLink}
//         target="_blank"
//         rel="noopener noreferrer"
//         style={{
//           display: "inline-block",
//           padding: "15px 25px",
//           margin: "10px",
//           backgroundColor: "#4caf50",
//           color: "#fff",
//           borderRadius: "5px",
//           textDecoration: "none",
//           fontWeight: 600,
//           fontSize: "16px",
//         }}
//       >
//         شاهد البث المباشر العادي
//       </a>

//       {/* الزر الثاني لرابط X */}
//       <a
//         href={xLink}
//         target="_blank"
//         rel="noopener noreferrer"
//         style={{
//           display: "inline-block",
//           padding: "15px 25px",
//           margin: "10px",
//           backgroundColor: "#1a237e",
//           color: "#fff",
//           borderRadius: "5px",
//           textDecoration: "none",
//           fontWeight: 600,
//           fontSize: "16px",
//         }}
//       >
//         شاهد البث المباشر على منصة X
//       </a>

//       <p style={{ marginTop: "20px", color: "gray" }}>
//         روابط منصة X لا يمكن عرضها داخل الموقع، سيتم فتحها في نافذة جديدة
//       </p>
//     </div>
//   );
// }
// ============================
// pages/live-x-button.js
export default function LiveXButton() {
  const xLink = "https://x.com/i/broadcasts/1YpJkkdvAAwJj";

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2 style={{ color: "#1a237e" }}>
        البث المباشر لدرس فضيلة الشيخ/ أ.د. حمود بن محسن الدعجاني
      </h2>

      <a
        href={xLink}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "inline-block",
          padding: "15px 25px",
          marginTop: "20px",
          backgroundColor: "#1a237e",
          color: "#fff",
          borderRadius: "5px",
          textDecoration: "none",
          fontWeight: 600,
          fontSize: "16px",
        }}
      >
        شاهد البث المباشر على منصة X
      </a>

      <p style={{ marginTop: "10px", color: "gray" }}>
        روابط منصة X لا يمكن عرضها داخل الموقع، سيتم فتحها في نافذة جديدة
      </p>
    </div>
  );
}
