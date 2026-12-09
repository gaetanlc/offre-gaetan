// ========== FORMULAIRE DE CONTACT ==========
const formulaire = document.querySelector('.formulaire');
const message = document.querySelector('.formulaire-message');
const bouton = formulaire.querySelector('button[type="submit"]');

formulaire.addEventListener('submit', async (event) => {
  // 1. On empêche le navigateur de changer de page
  event.preventDefault();

  // 2. On bloque le bouton pour éviter les doubles envois
  bouton.disabled = true;
  bouton.textContent = 'Envoi en cours…';
  message.textContent = '';
  message.className = 'formulaire-message';

  try {
    // 3. On envoie les données à Formspree
    const reponse = await fetch(formulaire.action, {
      method: 'POST',
      body: new FormData(formulaire),
      headers: { Accept: 'application/json' },
    });

    if (!reponse.ok) {
      throw new Error('Réponse Formspree : ' + reponse.status);
    }

    // 4. Succès : message + on vide le formulaire
    message.textContent = 'Merci ! Votre demande est bien partie, je vous réponds sous 24 h.';
    message.classList.add('formulaire-message--succes');
    formulaire.reset();
  } catch (erreur) {
    // 5. Échec : message d'erreur, on garde ce qui a été tapé
    console.error(erreur);
    message.textContent = "Oups, l'envoi n'a pas fonctionné. Réessayez, ou contactez-moi directement par e-mail ou téléphone.";
    message.classList.add('formulaire-message--erreur');
  } finally {
    // 6. Dans tous les cas, on réactive le bouton
    bouton.disabled = false;
    bouton.textContent = 'Envoyer ma demande';
  }
});

// ========== APPARITION AU SCROLL ==========
// Même liste d'éléments que dans le CSS
const elementsAnimes = document.querySelectorAll('.atout, .carte, .option, .etape, .contact');

// 1. Effet cascade : chaque élément attend un peu plus que son voisin de gauche
elementsAnimes.forEach((element) => {
  const freres = [...element.parentElement.children];
  const position = freres.indexOf(element);
  element.style.setProperty('--delai', position * 120 + 'ms');
});

// 2. L'observateur : il prévient quand un élément entre dans l'écran
const observateur = new IntersectionObserver((entrees) => {
  entrees.forEach((entree) => {
    const dansLEcran = entree.isIntersecting;
    const dejaPasse = entree.boundingClientRect.top < 0;

    if (dansLEcran || dejaPasse) {
      entree.target.classList.add('visible');
      observateur.unobserve(entree.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px',
});

// 3. On lui confie tous nos éléments
elementsAnimes.forEach((element) => observateur.observe(element));