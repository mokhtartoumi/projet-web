// ============================================================
// JavaScript of the PLANETS page (planetes.html)
// Calculates your weight on every planet.
// Weight on a planet = your weight on Earth x the gravity of the planet
// (the gravity of each planet is in data.js)
// ============================================================

// Called when the form is sent (onsubmit="hasibWazn(); return false;")
function hasibWazn() {
  // 1) read the number written by the user
  var wazn = parseFloat(document.getElementById("wazn").value);
  var natija = document.getElementById("natija");

  // 2) check that it is a valid number
  if (isNaN(wazn) || wazn <= 0) {
    natija.innerHTML = '<div class="alert alert-danger">Entre un poids valide, en kg.</div>';
    return;
  }

  // 3) build the list: one line per planet
  var html = '<ul class="list-group mb-3">';
  for (var i = 0; i < kolKawakeb.length; i++) {
    var poids = wazn * kolKawakeb[i].gravite;
    html += '<li class="list-group-item d-flex justify-content-between">';
    html += '<span>' + kolKawakeb[i].nom + '</span>';
    html += '<strong>' + poids.toFixed(1) + ' kg</strong>';
    html += '</li>';
  }
  html += '</ul>';

  // 4) a little joke at the end
  html += '<div class="alert alert-warning">Astuce : pour te sentir plus léger, va sur Mercure ou sur Mars. ';
  html += 'Si tu es au régime, évite Jupiter !</div>';

  // 5) show the result in the page
  natija.innerHTML = html;
}
