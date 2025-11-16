import Sidebar from "../../components/Sidebar";

export default function AdminDashboard() {
  return (
    <div style={{ display: "flex", direction: "rtl" }}>
      {/* الشريط الجانبي */}
      <Sidebar />

      {/* المحتوى الرئيسي */}
      <main
        style={{
          flex: 1,
          padding: "20px",
          marginRight: "280px", // علشان ما يغطيه السيدبار
        }}
      >
        <h1>لوحة التحكم</h1>
        <p>مرحبًا بك في لوحة إدارة موقع الدعجاني.</p>
      </main>
    </div>
  );
}
