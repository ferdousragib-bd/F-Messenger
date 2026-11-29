import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, sendPasswordResetEmail } from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js';
import { getFirestore, doc, getDoc, setDoc, collection, getDocs, serverTimestamp } from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js';

const firebaseConfig = {
  apiKey: 'AIzaSyAxgrYWN6wrhp7MfO1BNhHigd6koWh1BRk',
  authDomain: 'adda-social-bab85.firebaseapp.com',
  projectId: 'adda-social-bab85',
  storageBucket: 'adda-social-bab85.firebasestorage.app',
  messagingSenderId: '135755921114',
  appId: '1:135755921114:web:e441f98786b34366f797e3',
  measurementId: 'G-G4BHZW4RKM'
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

function cleanUser(data, uid) {
  const { password, isAdmin, ...safe } = data || {};
  return { ...safe, id: uid, uid };
}
async function loadState() {
  const result = { users: [], posts: [], messages: [], notifications: [], reports: [] };
  for (const name of ['users', 'posts']) {
    const snap = await getDocs(collection(db, name));
    result[name] = snap.docs.map(d => ({ id: d.id, ...d.data() }));
  }
  return result;
}
async function saveState(state) {
  const user = auth.currentUser;
  if (!user) return;
  const profile = state.users.find(u => u.id === user.uid || u.uid === user.uid);
  if (profile) await setDoc(doc(db, 'users', user.uid), cleanUser(profile, user.uid), { merge: true });
}
async function register({ name, username, email, password, avatar, cover }) {
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  const uid = credential.user.uid;
  const profile = { uid, id: uid, name, username, bio: 'আড্ডা প্ল্যাটফর্মে নতুন যুক্ত হয়েছি!', avatar, cover, isPrivate: false, isSuspended: false, followers: [], following: [], blockedUsers: [], createdAt: serverTimestamp() };
  await setDoc(doc(db, 'users', uid), profile);
  return { ...profile, email: credential.user.email, isAdmin: false };
}
async function login(email, password) {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  const uid = credential.user.uid;
  const snap = await getDoc(doc(db, 'users', uid));
  if (!snap.exists()) throw new Error('PROFILE_NOT_FOUND');
  const token = await credential.user.getIdTokenResult(true);
  const profile = cleanUser(snap.data(), uid);
  profile.email = credential.user.email;
  profile.isAdmin = token.claims.admin === true;
  if (profile.isSuspended) { await signOut(auth); throw new Error('ACCOUNT_SUSPENDED'); }
  return profile;
}
window.AddaFirebase = {
  auth, loadState, saveState, register, login,
  logout: () => signOut(auth),
  resetPassword: email => sendPasswordResetEmail(auth, email),
  onAuthStateChanged: callback => onAuthStateChanged(auth, callback),
  async getCurrentProfile() {
    const user = auth.currentUser;
    if (!user) return null;
    const snap = await getDoc(doc(db, 'users', user.uid));
    if (!snap.exists()) return null;
    const token = await user.getIdTokenResult(true);
    const profile = cleanUser(snap.data(), user.uid);
    profile.email = user.email;
    profile.isAdmin = token.claims.admin === true;
    return profile;
  }
};
window.AddaFirebaseReady = Promise.resolve(window.AddaFirebase);