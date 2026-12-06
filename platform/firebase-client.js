import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, sendPasswordResetEmail, sendEmailVerification, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import { getFirestore, doc, collection, getDoc, getDocs, setDoc, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
const db = getFirestore(app);
function uid(){ if(!auth.currentUser) throw new Error("Please sign in first."); return auth.currentUser.uid; }
export const observeSession = callback => onAuthStateChanged(auth, callback);
export async function register(email,password){ const result = await createUserWithEmailAndPassword(auth,email.trim(),password); await sendEmailVerification(result.user); return result.user; }
export const login = (email,password) => signInWithEmailAndPassword(auth,email.trim(),password);
export const logout = () => signOut(auth);
export const resetPassword = email => sendPasswordResetEmail(auth,email.trim());
export async function getProfile(){ const snap = await getDoc(doc(db,"customers",uid())); return snap.exists()?snap.data():null; }
export async function saveProfile({name,phone}){ await setDoc(doc(db,"customers",uid()),{name:name.trim(),phone:phone.trim(),email:auth.currentUser.email,updatedAt:serverTimestamp()},{merge:true}); }
const petFields = ["name","species","breed","birthDate","feeding","medications","behavior","vetName","vetPhone","emergencyName","emergencyPhone"];
export async function listPets(){ const snap=await getDocs(collection(db,"customers",uid(),"pets")); return snap.docs.map(d=>({...d.data(),id:d.id})); }
export async function savePet(input,id){ const data=Object.fromEntries(petFields.map(key=>[key,String(input[key]??"").trim()])); if(!data.name||!data.species) throw new Error("Pet name and species are required."); data.updatedAt=serverTimestamp(); const path=collection(db,"customers",uid(),"pets"); if(id){await setDoc(doc(path,id),data,{merge:true});return id;} return (await addDoc(path,data)).id; }
