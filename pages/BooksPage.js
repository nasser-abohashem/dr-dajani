import { useEffect, useState } from "react";
import Link from "next/link";
import "bootstrap/dist/css/bootstrap.min.css";
import { db } from "../firebaseConfig";
import { collection, getDocs } from "firebase/firestore";
import { getStorage, ref, getDownloadURL } from "firebase/storage";

export default function BooksPage() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    async function fetchBooks() {
      try {
        const querySnapshot = await getDocs(collection(db, "books"));
        const storage = getStorage();

        const booksData = await Promise.all(
          querySnapshot.docs.map(async (doc) => {
            const data = doc.data();
            let pdfUrl = "";
            if (data.pdfFilename) {
              const pdfRef = ref(storage, `books/${data.pdfFilename}`);
              pdfUrl = await getDownloadURL(pdfRef);
            }
            return { id: doc.id, ...data, pdf: pdfUrl };
          })
        );

        setBooks(booksData);
      } catch (err) {
        console.error("فشل تحميل البيانات", err);
      }
    }

    fetchBooks();
  }, []);

  const coverStyle = {
    width: "100%",
    height: "320px",
    objectFit: "contain",
    backgroundColor: "#f8f9fa",
    borderRadius: "6px 6px 0 0",
  };

  return (
    <div className="container mt-5" dir="rtl">
      <h2 className="text-center mb-4">الكتب</h2>
      <div className="row">
        {books.map((book) => (
          <div className="col-md-4 mb-4" key={book.id}>
            <div className="card h-100 shadow">
              <Link href={`/book/${book.id}`} legacyBehavior>
                <a style={{ textDecoration: "none", color: "inherit", cursor: "pointer" }}>
                  <div className="card-body text-center">
                    <h5 style={{ color: "blue" }}>{book.title}</h5>
                    <p className="card-text">{book.description}</p>
                    <p style={{ color: "red", fontWeight: "bold" }}>{book.author}</p>
                  </div>
                </a>
              </Link>

              <div className="card-footer text-center">
                <Link href={`/book/${book.id}`} legacyBehavior>
                  <a className="btn btn-primary" style={{ width: "100%" }}>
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
