import { initializeApp } from "firebase/app";
import { getStorage, ref, getDownloadURL } from "firebase/storage";

const firebaseConfig = {
  apiKey: "ضع مفتاح API من مشروع flower-nasser",
  authDomain: "flower-nasser.firebaseapp.com",
  projectId: "flower-nasser",
  storageBucket: "flower-nasser.appspot.com",
  messagingSenderId: "ضع الـ Sender ID",
  appId: "ضع الـ App ID"
};

const app = initializeApp(firebaseConfig);
const storage = getStorage(app);

export { storage, ref, getDownloadURL };
