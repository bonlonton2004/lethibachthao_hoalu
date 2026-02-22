// ===== FIREBASE CONFIGURATION =====
// Lưu dữ liệu lên cloud để không bị mất khi deploy GitHub Pages

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
import {
    getFirestore,
    doc, setDoc, getDoc,
    collection, getDocs
} from "https://www.gstatic.com/firebasejs/12.9.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyDYJeJ8rQ3V4Ki4lOVsmxbCHmwWDqE3yGY",
    authDomain: "em-hoc-tu-lap.firebaseapp.com",
    projectId: "em-hoc-tu-lap",
    storageBucket: "em-hoc-tu-lap.firebasestorage.app",
    messagingSenderId: "838272823412",
    appId: "1:838272823412:web:ccb65cbc6da54fbe302121"
};

const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);

// Expose to global scope (để dùng trong storage.js - non-module)
window.db = db;
window.fsDoc = doc;
window.fsSetDoc = setDoc;
window.fsGetDoc = getDoc;
window.fsCollection = collection;
window.fsGetDocs = getDocs;

console.log('✅ Firebase Firestore đã kết nối!');
