// components/AdminBackButton.jsx
import { useRouter } from "next/router";

export default function AdminBackButton() {
  const router = useRouter();

  const goHome = () => {
    router.push("/admin"); // إعادة التوجيه للشاشة الرئيسية للأدمن
  };

  return (
    <button
      onClick={goHome}
      style={{
        padding: "8px 15px",
        marginBottom: "15px",
        borderRadius: "6px",
        backgroundColor: "#004085",
        color: "#fff",
        border: "none",
        cursor: "pointer",
        fontWeight: "bold"
      }}
    >
      🏠 الرجوع إلى لوحة التحكم
    </button>
  );
}
