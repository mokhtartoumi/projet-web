// ============================================================
// JavaScript of the CONTACT page (contact.html)
// Checks the form and shows a thank you message.
// NOTE: there is no server, so the message is not really sent.
// It is a demonstration of a contact form.
// ============================================================

// Called when the form is sent: onsubmit="ersalRisala(event)"
function ersalRisala(event) {
  // stops the browser from reloading the page
  event.preventDefault();

  var formulaire = document.getElementById("form-contact");

  // checkValidity() is true only if all required fields are correct
  if (!formulaire.checkValidity()) {
    // "was-validated" is a Bootstrap class: it shows green/red borders
    formulaire.classList.add("was-validated");
    return;
  }

  // everything is fine: hide the form and show the thank you message
  document.getElementById("esm-shoukran").textContent = document.getElementById("nom").value;
  formulaire.classList.add("d-none");
  document.getElementById("shoukran").classList.remove("d-none");
}

// "Send another message" button: shows the empty form again
function risalaJadida() {
  var formulaire = document.getElementById("form-contact");
  formulaire.reset();
  formulaire.classList.remove("was-validated");
  formulaire.classList.remove("d-none");
  document.getElementById("shoukran").classList.add("d-none");
}
