// ============================================================
// PKPJ — Firebase init (Firestore + Storage + Auth)
// Single source of truth for firebaseConfig.
//
// This file is loaded as <script type="module" src="firebase-init.js">.
// Most pages in this app are plain classic <script> blocks (their onclick=""
// handlers rely on top-level `function foo(){}` becoming a real global,
// which only works in classic scripts, not modules). So on top of the normal
// `export`s (used by home.html/app.js, which ARE modules), this file also
// attaches the Firestore/Storage helpers to `window` so the classic-script
// pages can call them as bare identifiers (e.g. `collection(db, "pesanan")`).
// Module scripts are deferred (run after parsing, before DOMContentLoaded),
// so by the time any page's DOMContentLoaded handler runs, these are ready.
// ============================================================
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import {
  getFirestore, collection, doc, getDocs, getDoc, addDoc, setDoc, updateDoc, deleteDoc,
  query, where, orderBy, serverTimestamp,
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";
import { getStorage, ref, uploadString, getDownloadURL } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-storage.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDdmjCi2O5fg3EAdq9gUxkAP1w1WEj1syw",
  authDomain: "pkpj-e163f.firebaseapp.com",
  projectId: "pkpj-e163f",
  storageBucket: "pkpj-e163f.firebasestorage.app",
  messagingSenderId: "897799514530",
  appId: "1:897799514530:web:7374f7bf8f097a86562afb",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);

window.db = db;
window.storage = storage;
window.auth = auth;
window.collection = collection;
window.doc = doc;
window.getDocs = getDocs;
window.getDoc = getDoc;
window.addDoc = addDoc;
window.setDoc = setDoc;
window.updateDoc = updateDoc;
window.deleteDoc = deleteDoc;
window.query = query;
window.where = where;
window.orderBy = orderBy;
window.serverTimestamp = serverTimestamp;
window.storageRef = ref;
window.uploadString = uploadString;
window.getDownloadURL = getDownloadURL;
