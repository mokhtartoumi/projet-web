// ============================================================
// JavaScript of the PLANET DETAIL page (planete.html)
// The same page shows ALL the planets.
// The link decides which one: planete.html?nom=mars
// The script reads "mars" in the link, finds the planet in data.js
// and writes its information inside the page.
// ============================================================

function chargerKawkab() {

  // 1) read the name in the link (after "?nom=")
  var parametres = new URLSearchParams(window.location.search);
  var nom = parametres.get("nom");

  // 2) look for this planet in the list (data.js)
  var position = -1;
  for (var i = 0; i < kolKawakeb.length; i++) {
    if (kolKawakeb[i].id === nom) {
      position = i;
    }
  }

  // 3) if the name is not found, we show an error message and stop
  if (position === -1) {
    document.getElementById("contenu").classList.add("d-none");
    document.getElementById("erreur").classList.remove("d-none");
    return;
  }

  var k = kolKawakeb[position];   // k = the planet we found

  // 4) fill the page with the planet information
  document.title = k.nom + " - Astronomie";
  document.getElementById("fil-nom").textContent = k.nom;
  document.getElementById("kawkab-sura").className = "kawkab kawkab-kabir " + k.classe;
  document.getElementById("esm").textContent = k.nom;
  document.getElementById("naw3").textContent = k.type;
  document.getElementById("ordre").textContent = k.ordre + "ème planète à partir du Soleil";
  document.getElementById("wasf").textContent = k.wasf;
  document.getElementById("fait").textContent = k.fait;
  document.getElementById("mouhima").textContent = k.mission;

  // 5) the table of key data: [label, value]
  var tafasil = [
    ["Distance du Soleil", k.distance],
    ["Diamètre", k.diametre],
    ["Durée d'un jour", k.jour],
    ["Durée d'une année", k.annee],
    ["Température", k.temperature],
    ["Nombre de lunes", k.lunes]
  ];
  var html = "";
  for (var j = 0; j < tafasil.length; j++) {
    html += '<li class="list-group-item d-flex justify-content-between">';
    html += '<span class="text-secondary">' + tafasil[j][0] + '</span>';
    html += '<strong class="text-end">' + tafasil[j][1] + '</strong>';
    html += '</li>';
  }
  document.getElementById("tafasil").innerHTML = html;

  // 6) the "previous" and "next" buttons
  var sabiq = document.getElementById("sabiq");
  var tali = document.getElementById("tali");

  if (position > 0) {
    var avant = kolKawakeb[position - 1];
    sabiq.href = "planete.html?nom=" + avant.id;
    sabiq.textContent = "← " + avant.nom;
  } else {
    sabiq.classList.add("disabled");   // no planet before Mercury
    sabiq.textContent = "←";
  }

  if (position < kolKawakeb.length - 1) {
    var apres = kolKawakeb[position + 1];
    tali.href = "planete.html?nom=" + apres.id;
    tali.textContent = apres.nom + " →";
  } else {
    tali.classList.add("disabled");    // no planet after Neptune
    tali.textContent = "→";
  }
}

// run the function when the page opens
chargerKawkab();
