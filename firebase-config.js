// Paste your Firebase web config below (Firebase Console > Project settings > Your apps).
// Until then the site runs in LOCAL DEMO MODE with mock blocked dates, so the UI works out of the box.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, getDocs, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

export const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

export const isLive = !firebaseConfig.apiKey.startsWith("YOUR_");
export const db = isLive ? getFirestore(initializeApp(firebaseConfig)) : null;

const inDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
const MOCK_BLOCKED = [inDays(9), inDays(16), inDays(30)];

// blocked_dates docs: { date: "YYYY-MM-DD" } (or use the date as the document ID)
export async function getBlockedDates() {
  if (!isLive) return MOCK_BLOCKED;
  try {
    const snap = await getDocs(collection(db, "blocked_dates"));
    return snap.docs.map(d => d.data().date || d.id);
  } catch (e) { console.warn("blocked_dates read failed, using mock", e); return MOCK_BLOCKED; }
}

export async function submitInquiry(data) {
  const doc = { ...data, status: "new", totalPrice: 0, amountPaid: 0, isFullyPaid: false, driveLink: "" };
  if (!isLive) { console.info("[demo mode] inquiry not saved:", doc); return "demo"; }
  const ref = await addDoc(collection(db, "inquiries"), { ...doc, createdAt: serverTimestamp() });
  return ref.id;
}
