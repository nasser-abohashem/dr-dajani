import { useEffect, useState } from 'react';
import Link from 'next/link';
import 'bootstrap/dist/css/bootstrap.min.css';
import { db } from '../firebaseConfig';
import { collection, getDocs } from 'firebase/firestore';
import { getStorage, ref, getDownloadURL } from 'firebase/storage';

export default function BooksPagefkry() {
  const [booksfkry, setBooksfkry] = useState([]);

  useEffect(() => {
    async function fetchBooksFkry() {
      try {
        // 1️⃣ جلب البيانات من Firestore
        const querySnapshot = await getDocs(collection(db, "booksfkry"));
        const booksData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

        // 2️⃣ جلب روابط PDF من Storage
        const storage = getStorage(); // يستخدم Storage من Firebase
        const booksWithPdf = await Promise.all(
          booksData.map(async (book) => {
            if (book.pdfFilename) {
              try {
                const pdfRef = ref(storage, `booksfkry/${book.pdfFilename}`);
                const pdfUrl = await getDownloadURL(pdfRef);
                return { ...book, pdf: pdfUrl };
              } catch (err) {
                console.warn(`فشل تحميل PDF للكتاب ${book.title}`, err);
                return { ...book, pdf: null };
              }
            }
            return { ...book, pdf: null };
          })
        );

        setBooksfkry(booksWithPdf);
      } catch (err) {
        console.error("فشل تحميل بيانات كتب الأمن الفكري", err);
      }
    }

    fetchBooksFkry();
  }, []);

  const coverStyle = {
    width: '100%',
    height: '320px',
    objectFit: 'contain',
    backgroundColor: '#f8f9fa',
    borderRadius: '6px 6px 0 0',
  };

  return (
    <div className="container mt-5" dir="rtl">
      <h2 className="text-center mb-4">كتب وبحوث الأمن الفكري</h2>
      <div className="row">
        {booksfkry.map((book) => (
          <div className="col-md-4 mb-4" key={book.id}>
            <div className="card h-100 shadow">
              <Link href={`/bookfkry/${book.id}`} legacyBehavior>
                <a style={{ textDecoration: 'none', color: 'inherit', cursor: 'pointer' }}>
                  <div className="card-body text-center">
                    <h5 style={{ color: "blue" }}>{book.title}</h5>
                    <p className="card-text">{book.description}</p>
                    <p style={{ color: "red", fontWeight: "bold" }}>{book.author}</p>
                  </div>
                </a>
              </Link>

              <div className="card-footer text-center">
                <Link href={`/bookfkry/${book.id}`} legacyBehavior>
                  <a className="btn btn-primary" style={{ width: '100%' }}>
                    عرض الكتاب
                  </a>
                </Link>
              </div>

              {book.pdf && (
                <div className="text-center mb-3">
                  <a href={book.pdf} download className="btn btn-success">
                    تنزيل PDF
                  </a>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
