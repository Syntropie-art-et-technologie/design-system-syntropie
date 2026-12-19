"use strict";
/* Syntropie Design System — comportements de la page de démonstration.
   Trois interactions seulement : navigation mobile, onglets, copie de token.
   Aucune dépendance. */

/* Navigation mobile : bouton burger */
const burger = document.querySelector(".syn-nav__burger");
const liens = document.querySelector(".syn-nav__liens");
if (burger && liens) {
  burger.addEventListener("click", () => {
    const ouvert = liens.classList.toggle("ouvert");
    burger.setAttribute("aria-expanded", String(ouvert));
  });
}

/* Onglets : un seul panneau visible, navigation au clavier par les flèches */
const boutons = Array.from(document.querySelectorAll(".syn-onglets__bouton"));
function activerOnglet(bouton) {
  boutons.forEach((b) => {
    const actif = b === bouton;
    b.setAttribute("aria-selected", String(actif));
    const panneau = document.getElementById(b.getAttribute("aria-controls"));
    if (panneau) panneau.hidden = !actif;
  });
  bouton.focus();
}
boutons.forEach((b, i) => {
  b.addEventListener("click", () => activerOnglet(b));
  b.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const sens = e.key === "ArrowRight" ? 1 : -1;
    activerOnglet(boutons[(i + sens + boutons.length) % boutons.length]);
  });
});

/* Tokens : cliquer une pastille copie sa variable CSS dans le presse-papiers */
document.querySelectorAll("[data-token]").forEach((el) => {
  el.addEventListener("click", async () => {
    const texte = "var(" + el.getAttribute("data-token") + ")";
    try {
      await navigator.clipboard.writeText(texte);
      el.setAttribute("data-copie", "Copié : " + texte);
      setTimeout(() => el.removeAttribute("data-copie"), 1600);
    } catch (err) {
      el.setAttribute("data-copie", texte);
      setTimeout(() => el.removeAttribute("data-copie"), 1600);
    }
  });
});
