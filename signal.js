(() => {
  const grid = document.querySelector('.signal-home .grid');
  if (!grid) return;
  const cards = [...grid.querySelectorAll('.card')];
  const search = document.querySelector('.signal-search');
  const input = search?.querySelector('input');
  if (input) {
    const result = search.querySelector('[role="status"]');
    const items = cards.map(card => [card, card.querySelector('h3').textContent.concat(' ',card.querySelector('p').textContent).toLocaleLowerCase()]);
    function filter() {
      const words = input.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
      let count = 0;
      for (const [card, text] of items) {
        const matches = words.every(word => text.includes(word));
        card.hidden = !matches;
        if (matches) count++;
      }
      result.textContent = count ? count + (count === 1 ? ' article' : ' articles') : 'No matches. Try a different keyword.';
    }
    search.hidden = false;
    input.addEventListener('input', filter);
    filter();
  }
  if (!('IntersectionObserver' in window)) return;
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(({target,isIntersecting}) => target.classList.toggle('in-signal-view',isIntersecting));
  }, {threshold:0.12});
  document.querySelectorAll('.hero-content,.profile,.featured,.section-title,.grid .card').forEach((element,index) => {
    element.style.setProperty('--signal-delay', (index % 3) * 55 + 'ms');
    reveal.observe(element);
  });
})();
