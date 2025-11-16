import { useState } from "react";
import Sidebar from "./Sidebar";

export default function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => setSidebarOpen(prev => !prev);

  return (
    <div style={{ display: "flex", flexDirection: "row" }}>
      {sidebarOpen && <Sidebar onClose={() => setSidebarOpen(false)} />}

      <div style={{
        flex: 1,
        marginRight: sidebarOpen ? 280 : 0,
        transition: "margin 0.3s ease",
        padding: 20,
        minHeight: "100vh",
        background: "#f0f2f5"
      }}>
        <button
          onClick={toggleSidebar}
          style={{
            display: "none",
            position: "fixed",
            top: 15,
            right: 15,
            zIndex: 1100,
            background: "#004085",
            color: "#fff",
            border: "none",
            padding: "10px 15px",
            borderRadius: 5
          }}
          className="mobile-toggle"
        >
          ☰
        </button>
        {children}
      </div>

      <style jsx>{`
        @media (max-width: 991px) {
          .mobile-toggle { display: block; }
        }
      `}</style>
    </div>
  );
}
