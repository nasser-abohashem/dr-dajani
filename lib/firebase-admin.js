// import admin from "firebase-admin";
// import serviceAccount from "../dr-dajani-firebase-adminsdk-xxxxx.json" assert { type: "json" };

// if (!admin.apps.length) {
//   admin.initializeApp({
//     credential: admin.credential.cert(serviceAccount),
//     storageBucket: "flower-nasser.appspot.com", // أضف هذا لتقدر تتعامل مع الملفات أيضًا
//   });
// }

// export const db = admin.firestore();
// export const bucket = admin.storage().bucket();


import admin from "firebase-admin";
import serviceAccount from "./dr-dajani-firebase-adminsdk-fbsvc-8017934518.json" assert { type: "json" };


if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

export const db = admin.firestore();
