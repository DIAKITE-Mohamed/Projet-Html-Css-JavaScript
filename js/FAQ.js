document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('query');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.faq-card');
    const noResultsMsg = document.getElementById('no-results');
    let currentFilter = 'all';

    
    function filterQuestions() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        let visibleCount = 0;

        cards.forEach(card => {
            const category = card.getAttribute('data-category');
            
            
            const visibleText = card.textContent.toLowerCase();
            const keywords = card.getAttribute('data-keywords') || "";
            
            
            const matchesCategory = (currentFilter === 'all') || (currentFilter === category);
            const matchesSearch = visibleText.includes(searchTerm) || keywords.includes(searchTerm);

            if (matchesCategory && matchesSearch) {
                card.style.display = 'block';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        
        if (noResultsMsg) {
            noResultsMsg.style.display = (visibleCount === 0) ? 'block' : 'none';
        }
    }

    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.getAttribute('data-filter');
            filterQuestions();
        });
    });

    
    if (searchInput) {
        searchInput.addEventListener('input', filterQuestions);
    }

    
    cards.forEach(card => {
        card.addEventListener('click', () => {
            
            cards.forEach(c => {
                if(c !== card) {
                    c.classList.remove('active');
                    const content = c.querySelector('.faq-answer');
                    if(content) content.style.maxHeight = null;
                }
            });
            
            
            card.classList.toggle('active');
            const answer = card.querySelector('.faq-answer');
            if (card.classList.contains('active')){
                answer.style.maxHeight = answer.scrollHeight + "px";
            } else {
                answer.style.maxHeight = null;
            }
        });
    });
});