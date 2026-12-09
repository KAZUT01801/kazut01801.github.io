// =========================================================
// Pop-up des cartes (groupes de musique, rôles, ligues)
// Toute grille qui a la classe "avec-popup" : chaque carte n'affiche
// que son image et son titre ; un clic ouvre le texte complet dans une fenêtre.
// =========================================================

// 1. Création de la fenêtre (balise <dialog>), une seule pour toute la page
const popup = document.createElement('dialog');
popup.className = 'popup';
popup.innerHTML = `
  <button class="fermer" type="button" aria-label="Fermer">✕</button>
  <div class="contenu"></div>`;
document.body.appendChild(popup);

const contenu = popup.querySelector('.contenu');

// 2. Préparation des cartes
const grilles = document.querySelectorAll('.avec-popup');

for (const grille of grilles) {
  // Cette classe active le CSS qui cache le texte (si le JS ne marche pas, tout reste visible)
  grille.classList.add('popup-prete');

  for (const carte of grille.querySelectorAll('.carte')) {
    // Accessibilité : la carte devient focusable au clavier, comme un bouton
    carte.setAttribute('tabindex', '0');
    carte.setAttribute('role', 'button');

    carte.addEventListener('click', () => ouvrir(carte));
    carte.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        ouvrir(carte);
      }
    });
  }
}

// 3. Ouvrir : on copie le contenu de la carte dans la fenêtre
function ouvrir(carte) {
  contenu.innerHTML = carte.innerHTML;

  // Les éléments avec la classe "pas-popup" restent sur la carte mais ne vont pas dans la fenêtre
  for (const element of contenu.querySelectorAll('.pas-popup')) {
    element.remove();
  }

  popup.showModal();
}

// 4. Fermer : bouton ✕, clic sur le fond sombre (la touche Échap marche déjà toute seule)
popup.querySelector('.fermer').addEventListener('click', () => popup.close());
popup.addEventListener('click', (e) => {
  if (e.target === popup) {
    popup.close();
  }
});