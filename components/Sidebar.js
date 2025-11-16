import { useState, useEffect } from "react";
import Link from "next/link";

export default function Sidebar() {
  const [openLessons, setOpenLessons] = useState(false);
  const [openActivities, setOpenActivities] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const toggleLessons = () => {
    setOpenLessons(prev => { if(!prev) setOpenActivities(false); return !prev; });
  };

  const toggleActivities = () => {
    setOpenActivities(prev => { if(!prev) setOpenLessons(false); return !prev; });
  };

  const handleLinkClick = () => {
    setOpenLessons(false);
    setOpenActivities(false);
    if (isMobile) setSidebarOpen(false); // يختفي فقط على الموبايل
  };

  const handleLogout = () => {
    // إذا كان هناك توكن محفوظ في localStorage
    localStorage.removeItem("adminToken"); // أو أي اسم التوكن عندك
  
    // إعادة التوجيه مباشرة للصفحة الرئيسية للنافبار
    window.location.href = "/";
  };
  

  return (
    <>
    

      <aside className={`sidebar ${sidebarOpen ? "open" : "closed"}`}>
        <div className="text-center py-4 border-bottom" style={{ background: "#f8f9fa", color: "#004085" }}>
          <img src="/icons/logo_dajani.jpg" alt="الدكتور حمود الدعجاني"
            style={{ width: "90px", height: "90px", objectFit: "cover", border: "3px solid #004085", borderRadius: "8px" }}
          />
          <h5 className="mt-2" style={{ fontWeight: "bold" }}>لوحة تحكم موقع</h5>
          <h6>أ.د. حمود الدعجاني</h6>
        </div>

        <ul className="nav flex-column mt-3 px-2">
          <li className="nav-item">
            <Link href="/admin" legacyBehavior>
              <a className="nav-link custom-nav-link" onClick={handleLinkClick}>🏠 الرئيسية</a>
            </Link>
          </li>

          <li className="nav-item">
            <a className="nav-link custom-nav-link" onClick={(e)=>{ e.preventDefault(); toggleLessons(); }}>
              📖 الدروس العلمية ▾
            </a>
            {openLessons && (
              <ul className="submenu">
                <li><Link href="/admin/quran" legacyBehavior><a className="dropdown-item custom-item" onClick={handleLinkClick}>القرآن وعلومه</a></Link></li>
                <li><Link href="/admin/hadith" legacyBehavior><a className="dropdown-item custom-item" onClick={handleLinkClick}>الحديث وعلومه</a></Link></li>
                <li><Link href="/admin/aqeedah" legacyBehavior><a className="dropdown-item custom-item" onClick={handleLinkClick}>العقيدة</a></Link></li>
                <li><Link href="/admin/fiqh" legacyBehavior><a className="dropdown-item custom-item" onClick={handleLinkClick}>الفقه وأصوله</a></Link></li>
                <li><Link href="/admin/motfrqat" legacyBehavior><a className="dropdown-item custom-item" onClick={handleLinkClick}>متفرقات</a></Link></li>
              </ul>
            )}
          </li>

          <li className="nav-item">
            <Link href="/admin/mohadrat" legacyBehavior>
              <a className="nav-link custom-nav-link" onClick={handleLinkClick}>🎤 المحاضرات والكلمات</a>
            </Link>
          </li>

          <li className="nav-item">
            <Link href="/admin/books" legacyBehavior>
              <a className="nav-link custom-nav-link" onClick={handleLinkClick}>📚 إدارة الكتب</a>
            </Link>
          </li>

          <li className="nav-item">
            <a className="nav-link custom-nav-link" onClick={(e)=>{ e.preventDefault(); toggleActivities(); }}>
              🧠 الأمن الفكري ▾
            </a>
            {openActivities && (
              <ul className="submenu">
                <li><Link href="/admin/booksfkry" legacyBehavior><a className="dropdown-item custom-item" onClick={handleLinkClick}>كتب وبحوث</a></Link></li>
                <li><Link href="/admin/amnfkryaudio" legacyBehavior><a className="dropdown-item custom-item" onClick={handleLinkClick}>صوتيات</a></Link></li>
              </ul>
            )}
          </li>

          <li className="nav-item">
            <Link href="/admin/news" legacyBehavior>
              <a className="nav-link custom-nav-link" onClick={handleLinkClick}>إعلانات الدروس والمحاضرات</a>
            </Link>
          </li>

          <li className="nav-item">
            <Link href="/admin/live" legacyBehavior>
              <a className="nav-link custom-nav-link" onClick={handleLinkClick}>📺 البث المباشر</a>
            </Link>
          </li>

          <li className="nav-item mt-3">
            <button className="nav-link custom-nav-link logout-btn" onClick={handleLogout}>
              🚪 خروج
            </button>
          </li>
        </ul>
      </aside>

      <style jsx>{`
        .sidebar {
          width: 280px;
          background-color: #004085;
          color: #fff;
          min-height: 100vh;
          direction: rtl;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          position: fixed;
          top: 0;
          right: 0;
          overflow-y: auto;
          box-shadow: 0 0 15px rgba(0,0,0,0.3);
          transition: transform 0.3s ease;
          z-index: 1000;
        }
        .sidebar.closed { transform: translateX(100%); }
        .sidebar.open { transform: translateX(0); }

        .sidebar-toggle-btn {
          display: none;
          position: fixed;
          top: 15px;
          right: 15px;
          z-index: 1001;
          background-color: #004085;
          color: #fff;
          border: none;
          padding: 10px 15px;
          border-radius: 6px;
          font-size: 1.2rem;
        }

        @media (max-width: 768px) {
          .sidebar-toggle-btn { display: block; }
        }

        .nav-link { display: block; padding: 10px 15px; font-size: 1.1rem; font-weight: bold; color: #fff; border-radius: 6px; transition: color 0.3s, background-color 0.3s; cursor: pointer; }
        .nav-link:hover { color: #ffc107; background-color: rgba(255,255,255,0.1); }
        .submenu { background-color: #bde0fe; border-radius: 8px; margin-right: 10px; margin-top: 5px; padding: 5px; list-style: none; box-shadow: 0 6px 20px rgba(0,0,0,0.25); animation: fadeIn 0.3s ease-in-out; }
        .custom-item { color: #004085; display: block; padding: 6px 10px; border-radius: 6px; font-weight: 500; transition: all 0.3s; }
        .custom-item:hover { background-color: #0056b3; color: #fff; }
        .logout-btn { width: 100%; text-align: right; background: none; border: none; padding: 10px 15px; font-size: 1.1rem; }
        @keyframes fadeIn { from {opacity:0; transform:translateY(-5px);} to {opacity:1; transform:translateY(0);} }
      `}</style>
    </>
  );
}
