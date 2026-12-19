
import { db } from "./firebase-config.js";
import {
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const form = document.getElementById("voteForm");

if (form) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const nickname = document.getElementById("nickname").value.trim();
    const choice = document.querySelector('input[name="vote"]:checked');

    if (!choice) {
      alert("Escolha SIM ou NÃO.");
      return;
    }

    if (!/^[A-Za-z0-9_]{3,16}$/.test(nickname)) {
      alert("Nickname inválido. Use de 3 a 16 letras, números ou _.");
      return;
    }

    try {
      await addDoc(collection(db, "votes"), {
        nickname: nickname,
        vote: choice.value,
        createdAt: serverTimestamp()
      });

      alert(
        choice.value === "SIM"
          ? "Bem-vindo ao NECROMANCY!"
          : "Obrigado por responder. Até outra aventura!"
      );

      form.reset();
    } catch (error) {
      console.error(error);
      alert("Não foi possível registrar seu voto. Tente novamente.");
    }
  });
}
