// =========================================================
// Mode accessible (police lisible, contraste élevé, texte plus grand)
// Le script est chargé dans le <head> : la classe "accessible" est posée
// sur <html> avant l'affichage, donc la page ne « clignote » pas.
// Le choix est mémorisé dans le navigateur et suit le visiteur sur les 4 pages.
// =========================================================

const CLE = 'runeterra-mode-accessible';

// 1. Lire le choix enregistré (try/catch : certains navigateurs bloquent le stockage)
function lireChoix() {
  try {
    return localStorage.getItem(CLE) === 'oui';
  } catch (erreur) {
    return false;
  }
}

function enregistrerChoix(actif) {
  try {
    localStorage.setItem(CLE, actif ? 'oui' : 'non');
  } catch (erreur) {
    // pas de stockage possible : le mode marche quand même sur la page en cours
  }
}

// 2. Appliquer tout de suite le mode s'il était activé
if (lireChoix()) {
  document.documentElement.classList.add('accessible');
}

// 3. Quand la page est chargée, on ajoute le bouton dans l'en-tête
document.addEventListener('DOMContentLoaded', () => {
  const bouton = document.createElement('button');
  bouton.type = 'button';
  bouton.className = 'bouton-acces';

  // Met à jour le texte et l'état du bouton (aria-pressed : lu par les lecteurs d'écran)
  function afficherEtat() {
    const actif = document.documentElement.classList.contains('accessible');
    bouton.setAttribute('aria-pressed', actif);
    bouton.textContent = actif ? '✓ Mode accessible' : 'Mode accessible';
  }

  bouton.addEventListener('click', () => {
    const actif = document.documentElement.classList.toggle('accessible');
    enregistrerChoix(actif);
    afficherEtat();
  });

  afficherEtat();

  // Le bouton est placé tout au début de la page : c'est le premier élément
  // atteint avec la touche Tab (le CSS l'affiche en bas à gauche de l'écran)
  document.body.prepend(bouton);
});
