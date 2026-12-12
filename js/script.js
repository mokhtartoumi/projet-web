// ============================================================
// Our own JavaScript.
// It shows a random space fact when the button is clicked.
// ============================================================

// --- DATA ---
// An array (a list) of facts (kolMaaloumat = all the information).
// Each fact has a position number starting from 0
// (first fact = 0, second = 1, ...).
var kolMaaloumat = [
  "La lumière du Soleil met environ 8 minutes pour arriver sur Terre.",
  "Jupiter est si grande que toutes les autres planètes pourraient rentrer dedans.",
  "Une journée sur Vénus dure plus longtemps qu'une année sur Vénus.",
  "Il y a plus d'étoiles dans l'univers que de grains de sable sur Terre.",
  "La Lune s'éloigne de la Terre de quelques centimètres chaque année.",
  "Sur Mars, le coucher de soleil est de couleur bleue."
];

// --- FUNCTION (aridMaalouma = show information) ---
// This function is called from the HTML button with onclick="aridMaalouma()".
function aridMaalouma() {

  // Step 1: choose a random position (raqm = number) in the list.
  // Math.random() gives a number between 0 and 1,
  // we multiply it by the number of facts (kolMaaloumat.length),
  // and Math.floor() removes the decimals to get a whole number.
  var raqm = Math.floor(Math.random() * kolMaaloumat.length);

  // Step 2: find the <p id="maalouma"> element in the page,
  // and replace its text with the fact at that position.
  document.getElementById("maalouma").textContent = kolMaaloumat[raqm];
}
