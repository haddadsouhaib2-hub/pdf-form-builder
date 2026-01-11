import { db } from "./firebase.js";
import {
  doc, getDoc, addDoc, collection
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const id = new URLSearchParams(location.search).get("id");
const ref = doc(db, "forms", id);
const snap = await getDoc(ref);

snap.data().fields.forEach(f => {
  fillForm.innerHTML += `
    <label>${f.question}</label>
    <input type="${f.type}">
  `;
});
