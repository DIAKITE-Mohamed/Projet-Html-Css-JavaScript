

document.addEventListener("DOMContentLoaded", () => {
  const btnCandidater = document.getElementById("btn-candidater");
  const btnPlaquette = document.getElementById("btn-plaquette");

  btnCandidater.addEventListener("click", () => {
    alert(
      "Redirection vers la page de candidature aux Programmes Experts du Numérique (PEX) de l’Efrei.\nConsulte le site officiel pour les dates et modalités à jour.[web:12][web:13]"
    );
    
  });

  btnPlaquette.addEventListener("click", () => {
    alert(
      "Téléchargement de la plaquette PEX.\nRapproche-toi du site officiel de l’Efrei pour récupérer la dernière version.[web:12][web:13]"
    );
    
  });
});
