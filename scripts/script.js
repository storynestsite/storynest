const searchInput = document.querySelector('.search-bar input');
const storyCards = document.querySelectorAll('.story-card');

searchInput.addEventListener('input', () => {
  const query = searchInput.value.toLowerCase();
  storyCards.forEach(card => {
    const title = card.querySelector('.story-title').textContent.toLowerCase();
    card.style.display = title.includes(query) ? 'block' : 'none';
  });
});
