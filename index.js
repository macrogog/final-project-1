import { auth } from "./firebase.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

document.getElementById("loginForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const [email, password] = [...e.target.querySelectorAll("input")].map((i) => i.value);
  try {
    await signInWithEmailAndPassword(auth, email, password);
    window.location.href = "library.html";
  } catch (err) {
    alert("შესვლა ვერ მოხერხდა: " + err.message);
  }
});