import { db } from "./firebase.js";
import { collection, getDocs, query, orderBy } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

const ideasContainer = document.getElementById("ideasContainer");

async function loadIdeas() {
  if (!ideasContainer) return;

  ideasContainer.innerHTML = "<p>იტვირთება...</p>";

  try {
    const q = query(collection(db, "ideas"), orderBy("createdAt", "desc"));
    const querySnapshot = await getDocs(q);
    ideasContainer.innerHTML = "";

    if (querySnapshot.empty) {
      ideasContainer.innerHTML = "<p>ჯერ იდეები არ არსებობს</p>";
      return;
    }

    querySnapshot.forEach((doc) => {
      const idea = doc.data();
      const card = document.createElement("div");
      card.classList.add("idea-card");

      const imageUrl = idea.imageUrl || "images/default.jpg";

      card.style.background = `
        linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)),
        url(${imageUrl}) center/cover no-repeat
      `;
      card.style.color = "white";
      card.style.padding = "20px";
      card.style.borderRadius = "15px";
      card.style.marginBottom = "15px";

      const createdAt = idea.createdAt ? idea.createdAt.toDate().toLocaleString() : "";
      const user = idea.user || "უცნობი";

      card.innerHTML = `
        <div class="idea-overlay">
          <h3>${idea.title || "სათაური არაა"}</h3>
          <p><b>თემა:</b> ${idea.topic || "თემა არაა"}</p>
          <p>${idea.description || "აღწერა არაა"}</p>
          <small>ავტორი: ${user}</small><br>
          <small>${createdAt}</small>
        </div>
      `;
      ideasContainer.appendChild(card);
    });
  } catch (error) {
    console.error("Firestore load failed:", error);
    ideasContainer.innerHTML = "<p>შეცდომა მონაცემების ჩატვირთვისას ❌</p>";
  }
}

if (ideasContainer) loadIdeas();