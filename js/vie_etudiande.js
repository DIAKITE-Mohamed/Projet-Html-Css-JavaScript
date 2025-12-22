const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.campus-showcase').forEach(el => observer.observe(el));



      
// Version de secours : Force l'affichage après 500ms
window.addEventListener('load', () => {
  const sections = document.querySelectorAll('.campus-section');
  
  // Active l'observer normalement
  const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
          if (entry.isIntersecting) {
              entry.target.classList.add('active');
          }
      });
  }, { threshold: 0.1 });

  sections.forEach(section => {
      observer.observe(section);
      
      // SECURITÉ : Si ça bug, on force l'affichage après 1 seconde
      setTimeout(() => {
          section.classList.add('active'); 
      }, 1000);
  });
});


window.addEventListener('load', () => {
    // On sélectionne TOUS les éléments qu'on veut animer
    // Note : J'ai mis '#campus-section' car dans ton HTML c'est un ID, pas une classe.
    const sectionsToAnimate = document.querySelectorAll('#campus-section, #associations, #logement, .description');
    
    // Configuration de l'observateur
    const observerOptions = {
        root: null,      // Par rapport à la fenêtre
        threshold: 0.15  // L'animation se lance quand 15% de l'élément est visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Ajoute la classe 'active' qui lance le CSS
                entry.target.classList.add('active');
                
                // (Optionnel) On arrête d'observer une fois animé pour la performance
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // On lance l'observation sur chaque section
    sectionsToAnimate.forEach(section => {
        if(section) { // Vérification de sécurité
            observer.observe(section);
        }
    });

    
    const sliderTrack = document.querySelector('.slider-track');
    if (sliderTrack) {
        const sliderContent = sliderTrack.innerHTML;
        sliderTrack.innerHTML += sliderContent; 
    }
});


function scrollAsso(direction) {
    const track = document.getElementById('track-asso');
    
    const scrollAmount = 300; 
    
    if (direction === 1) {
        track.scrollLeft += scrollAmount; 
    } else {
        track.scrollLeft -= scrollAmount; 
    }
}