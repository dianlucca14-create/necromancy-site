
import { db, auth } from "./firebase-config.js";

import {
  collection,
  getDocs,
  query,
  orderBy
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

import {
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
  sendEmailVerification,
  reload
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";

const loginForm = document.getElementById("loginForm");
const votesList = document.getElementById("votesList");
const loginArea = document.getElementById("loginArea");
const adminArea = document.getElementById("adminArea");

if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    try {
      const credential = await signInWithEmailAndPassword(auth, email, password);

      if (!credential.user.emailVerified) {
        await sendEmailVerification(credential.user);
        alert("Enviamos um e-mail de verificação. Confira sua caixa de entrada e spam.");
        return;
      }

      await loadVotes();
    } catch (error) {
      console.error(error);
      alert("Não foi possível entrar. Confira seus dados.");
    }
  });
}

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    if (loginArea) loginArea.hidden = false;
    if (adminArea) adminArea.hidden = true;
    return;
  }

  await reload(user);

  if (user.email !== "dianlucca14@gmail.com" || !user.emailVerified) {
    if (loginArea) loginArea.hidden = false;
    if (adminArea) adminArea.hidden = true;
    return;
  }

  if (loginArea) loginArea.hidden = true;
  if (adminArea) adminArea.hidden = false;

  await loadVotes();
});

async function loadVotes() {
  if (!votesList) return;

  try {
    const snapshot = await getDocs(
      query(collection(db, "votes"), orderBy("createdAt", "desc"))
    );

    const votes = snapshot.docs.map((doc) => doc.data());

    const sim = votes.filter((v) => v.vote === "SIM").length;
    const nao = votes.filter((v) => v.vote === "NÃO").length;

    document.getElementById("totalVotes").textContent = votes.length;
    document.getElementById("simVotes").textContent = sim;
    document.getElementById("naoVotes").textContent = nao;

    votesList.replaceChildren();

    votes.forEach((vote) => {
      const item = document.createElement("li");
      item.textContent = `${vote.nickname} — ${vote.vote}`;
      votesList.appendChild(item);
    });
  } catch (error) {
    console.error(error);
    alert("Erro ao carregar os votos.");
  }
}

const searchInput = document.getElementById("searchVote");

if (searchInput) {
  searchInput.addEventListener("input", () => {
    const term = searchInput.value.toLowerCase();

    Array.from(votesList.children).forEach((item) => {
      item.hidden = !item.textContent.toLowerCase().includes(term);
    });
  });
}

const logoutButton = document.getElementById("logoutButton");

if (logoutButton) {
  logoutButton.addEventListener("click", () => signOut(auth));
}
