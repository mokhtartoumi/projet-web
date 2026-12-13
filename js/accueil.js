// ============================================================
// JavaScript of the HOME page (index.html)
// 1) the intro screen with the rocket
// 2) the random fact button
// 3) the "surprise me" button (random planet)
// ============================================================

// ---------- 1) INTRO SCREEN ----------
// The intro is a joke in 3 steps:
//   step 1: a fake portfolio page (Mokhtar Toumi)
//   step 2: "the teacher said NO portfolio"
//   step 3: loading bar, then the real site appears

// Shows one step and hides the other two
function montrerEtape(numero) {
  var intro = document.getElementById("intro");
  // the CSS uses this attribute to change the background color
  intro.setAttribute("data-etape", numero);

  for (var i = 1; i <= 3; i++) {
    document.getElementById("etape" + i).classList.add("d-none");
  }
  document.getElementById("etape" + numero).classList.remove("d-none");
}

// Closes the intro: the CSS class "makhfi" makes it fade out
function sakkirIntro() {
  var intro = document.getElementById("intro");
  intro.classList.add("makhfi");
  // We remember that the intro was already seen in this visit,
  // so it does not start again every time we come back to the home page
  try {
    sessionStorage.setItem("introVue", "oui");
  } catch (erreur) {
    // if the browser refuses storage, nothing happens
  }
}

// Starts the intro. setTimeout(function, time) runs a function
// after the given time in milliseconds (1000 ms = 1 second).
function bdaIntro() {
  montrerEtape(1);                                       // at 0 s: fake portfolio
  setTimeout(function () { montrerEtape(2); }, 3000);    // at 3 s: "no portfolio" (stays 5 seconds)
  setTimeout(function () { montrerEtape(3); }, 8000);    // at 8 s: loading bar
  setTimeout(sakkirIntro, 9500);                         // at 9.5 s: show the real site
}

// Starts the intro when the page opens
if (document.getElementById("intro")) {
  bdaIntro();
}

// ---------- 2) RANDOM FACT ----------

// An array (a list) of facts (kolMaaloumat = all the information).
var kolMaaloumat = [
  "La lumière du Soleil met environ 8 minutes pour arriver sur Terre.",
  "Jupiter est si grande que toutes les autres planètes pourraient rentrer dedans.",
  "Une journée sur Vénus dure plus longtemps qu'une année sur Vénus.",
  "Il y a plus d'étoiles dans l'univers que de grains de sable sur Terre.",
  "La Lune s'éloigne de la Terre de quelques centimètres chaque année.",
  "Sur Mars, le coucher de soleil est de couleur bleue.",
  "Dans l'espace, il n'y a pas d'air : personne ne peut t'entendre crier."
];

// Called by the button with onclick="aridMaalouma()"
function aridMaalouma() {
  // random position (raqm = number) in the list
  var raqm = Math.floor(Math.random() * kolMaaloumat.length);
  // replace the text of <p id="maalouma"> by the chosen fact
  document.getElementById("maalouma").textContent = kolMaaloumat[raqm];
}

// ---------- 3) SURPRISE ME ----------

// Chooses a random planet and opens its detail page.
// kolKawakeb comes from data.js
function planeteHasard() {
  var raqm = Math.floor(Math.random() * kolKawakeb.length);
  window.location.href = "planete.html?nom=" + kolKawakeb[raqm].id;
}
