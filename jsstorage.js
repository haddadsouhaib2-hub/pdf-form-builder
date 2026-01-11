import { db } from "./firebase.js";
import { fields } from "./builder.js";
import {
  collection, addDoc, getDocs
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

window.saveForm = async () => {
  const ref = await addDoc(collection(db, "forms"), {
    createdAt: Date.now(),
    fields
  });
  alert("?? ??? ???????");
  window.lastFormId = ref.id;
};

window.loadForms = async () => {
  const list = document.getElementById("formsList");
  const snap = await getDocs(collection(db, "forms"));
  snap.forEach(doc => {
    list.innerHTML += `
      <li>
        ????? ${doc.id}
        <a href="fill.html?id=${doc.id}">???</a>
      </li>`;
  });
};
