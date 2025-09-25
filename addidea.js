import { db, auth } from "./firebase.js";
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

const ideaForm = document.getElementById("ideaForm");
const message = document.getElementById("message");

// დარწმუნდი რომ მომხმარებელი ლოგინირებულია
auth.onAuthStateChanged((user) => {
  if (!user) {
    alert("გთხოვთ შესვლა");
    window.location.href = "index.html";
  }
});

ideaForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value.trim();
  const topic = document.getElementById("topic").value.trim();
  const description = document.getElementById("description").value.trim();

  if (!title || !topic || !description) {
    message.textContent = "გთხოვთ შეავსოთ ყველა ველი";
    return;
  }

  try {
    // დროებით სურათს გამოტოვებთ, რომ minimal ვერსია მუშაოს
    await addDoc(collection(db, "ideas"), {
      title,
      topic,
      description,
      imageUrl: "", // სურათი ამ ეტაპზე optional
      createdAt: serverTimestamp(),
      user: auth.currentUser.email,
    });

    message.textContent = "✅ იდეა წარმატებით დაემატა!";
    ideaForm.reset();

    // ავტო-redirect library.html
    setTimeout(() => {
      window.location.href = "library.html";
    }, 1000);
  } catch (error) {
    console.error("IDEA submit failed:", error);
    message.textContent = "❌ იდეის ატვირთვა ვერ მოხერხდა: " + error.message;
  }
});