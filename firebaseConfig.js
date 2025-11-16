// // firebaseConfig.js
// import { initializeApp, getApps, getApp } from "firebase/app";
// import { getFirestore } from "firebase/firestore";

// const firebaseConfig = {
//   apiKey: "AIzaSyDvb6p-dlfsUYlWkEd9ZEdbX7QUlnqlEtM",
//   authDomain: "dr-dajani.firebaseapp.com",
//   projectId: "dr-dajani",
//   storageBucket: "dr-dajani.appspot.com",
//   messagingSenderId: "194212885066",
//   appId: "1:194212885066:web:xxxx", // ممكن تسيبها فاضية لو مش ضرورية
// };

// // ✅ الحل لتفادي الخطأ (لا تعيد التهيئة لو التطبيق موجود مسبقًا)
// const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// // ✅ تهيئة Firestore
// const db = getFirestore(app);

// // ✅ التصدير
// export { db };
// ============================================
// firebaseConfig.js
// firebaseConfig.js
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDvb6p-dlfsUYlWkEd9ZEdbX7QUlnqlEtM",
  authDomain: "dr-dajani.firebaseapp.com",
  projectId: "dr-dajani",
  storageBucket: "dr-dajani.appspot.com",
  messagingSenderId: "194212885066",
  appId: "1:194212885066:web:xxxx",
};

// ✅ استخدم التطبيق الموجود إن وجد
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// ✅ Firestore + Storage
const db = getFirestore(app);
const storage = getStorage(app);

// ✅ التصدير
export { db, storage };

