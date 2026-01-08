document.getElementById("btn").onclick = function () {
  alert("Bravo ! Ton site fonctionne 🎉");
};
const form = document.getElementById("monFormulaire");
const message = document.getElementById("message");

form.onsubmit = function(e) {
  e.preventDefault(); // empêche le site de se recharger
  const nom = document.getElementById("nom").value;
  if(nom) {
    message.textContent = `Salut ${nom}, bienvenue sur ton site ! 🎉`;
  } else {
    message.textContent = "Écris ton nom avant d'envoyer.";
  }
}
const form2 = document.getElementById("form2");
const msg2 = document.getElementById("msg2");

if(form2){ // vérifie que le formulaire existe sur cette page
  form2.onsubmit = function(e){
    e.preventDefault();
    const email = document.getElementById("email").value;
    if(email){
      msg2.textContent = `Tu as écrit : ${email}`;
    } else {
      msg2.textContent = "Écris quelque chose avant d'envoyer !";
    }
  }
}
// Vérifie que les boutons existent
const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");
const btn3 = document.getElementById("btn3");
const response = document.getElementById("response");

if(btn1){
  btn1.onclick = () => response.textContent = "Tu as cliqué sur le bouton 1 🔥";
}
if(btn2){
  btn2.onclick = () => response.textContent = "Tu as cliqué sur le bouton 2 ⚡";
}
if(btn3){
  btn3.onclick = () => response.textContent = "Tu as cliqué sur le bouton 3 🌟";
}
// Boutons interactifs
const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");
const btn3 = document.getElementById("btn3");
const response = document.getElementById("response");

if(btn1) btn1.onclick = () => response.textContent = "Tu as cliqué sur le bouton 1 🔥";
if(btn2) btn2.onclick = () => response.textContent = "Tu as cliqué sur le bouton 2 ⚡";
if(btn3) btn3.onclick = () => response.textContent = "Tu as cliqué sur le bouton 3 🌟";
