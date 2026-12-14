// вся інтерактивність сайту один файл для fr і en

// 1 світла і темна тема
const boutonTheme = document.getElementById("bouton-theme");

boutonTheme.addEventListener("click", function () {
  // toggle додає клас якщо його нема і прибирає якщо є
  document.body.classList.toggle("sombre");

  const icone = boutonTheme.querySelector("i");
  if (document.body.classList.contains("sombre")) {
    icone.className = "fa-solid fa-sun";
  } else {
    icone.className = "fa-solid fa-moon";
  }
});

// 2 показати або сховати всі проєкти мобільності
const boutonMobilite = document.getElementById("bouton-mobilite");
const grilleMobilite = document.querySelector(".grille-mobilite");

boutonMobilite.addEventListener("click", function () {
  grilleMobilite.classList.toggle("tout-voir");

  // текст кнопки з data атрибутів тому один скрипт працює на обох мовах
  if (grilleMobilite.classList.contains("tout-voir")) {
    boutonMobilite.textContent = boutonMobilite.dataset.texteMasquer;
  } else {
    boutonMobilite.textContent = boutonMobilite.dataset.texteAfficher;
  }
});

// 3 перевірка форми контактів
const formulaire = document.getElementById("formulaire");
const retour = document.getElementById("formulaire-retour");

// мову беремо з html lang
const langue = document.documentElement.lang;
const messages = {
  fr: {
    vide: "Merci de remplir tous les champs.",
    email: "Merci d'indiquer une adresse e-mail valide.",
    ok: "Merci ! Votre message a bien été pris en compte."
  },
  en: {
    vide: "Please fill in all the fields.",
    email: "Please enter a valid e-mail address.",
    ok: "Thank you! Your message has been received."
  }
};
const textes = messages[langue] || messages.fr;

formulaire.addEventListener("submit", function (evenement) {
  // форма реально нікуди не відправляється
  evenement.preventDefault();

  const nom = document.getElementById("nom");
  const email = document.getElementById("email");
  const message = document.getElementById("message");

  nom.classList.remove("erreur");
  email.classList.remove("erreur");
  message.classList.remove("erreur");

  // чи всі поля заповнені
  let valide = true;
  if (nom.value.trim() === "") { nom.classList.add("erreur"); valide = false; }
  if (email.value.trim() === "") { email.classList.add("erreur"); valide = false; }
  if (message.value.trim() === "") { message.classList.add("erreur"); valide = false; }

  if (!valide) {
    retour.textContent = textes.vide;
    retour.style.color = "#d64545";
    return;
  }

  // чи пошта схожа на текст@текст.текст
  const formatEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!formatEmail.test(email.value.trim())) {
    email.classList.add("erreur");
    retour.textContent = textes.email;
    retour.style.color = "#d64545";
    return;
  }

  retour.textContent = textes.ok;
  retour.style.color = "#2e8b57";
  formulaire.reset();
});

// 4 список мов у плитці 7 мов
const boutonLangues = document.getElementById("bouton-langues");
const listeLangues = document.getElementById("liste-langues");

boutonLangues.addEventListener("click", function () {
  // міняємо hidden на протилежне при кожному кліку
  listeLangues.hidden = !listeLangues.hidden;
  const ouvert = !listeLangues.hidden;

  boutonLangues.parentElement.classList.toggle("ouvert", ouvert);
  boutonLangues.setAttribute("aria-expanded", ouvert);

  const texte = document.getElementById("texte-langues");
  if (document.documentElement.lang === "en") {
    texte.textContent = ouvert ? "Click to hide" : "Click to see";
  } else {
    texte.textContent = ouvert ? "Cliquer pour masquer" : "Cliquer pour voir";
  }
});

// 5 плитка 15+ проєктів відкриває всі проєкти
const lienProjets = document.getElementById("lien-projets");

lienProjets.addEventListener("click", function () {
  grilleMobilite.classList.add("tout-voir");
  boutonMobilite.textContent = boutonMobilite.dataset.texteMasquer;
});
