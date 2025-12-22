document.addEventListener('DOMContentLoaded', () => {
    
    const cards = document.querySelectorAll('.profile-card');

    setTimeout(() => {
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('visible');
            }, index * 200);
        });
    }, 100);

});