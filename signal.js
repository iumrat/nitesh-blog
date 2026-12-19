(() => {
  const grid = document.querySelector('.signal-home .grid');
  if (!grid) return;
  const cards = [...grid.querySelectorAll('.card')];
  const search = document.querySelector('.signal-search');
  const input = search?.querySelector('input');
  if (input) {
    const result = search.querySelector('[role="status"]');
    const topics = [['all','All'], ['ai','AI & Tools'], ['excel','Excel'], ['windows','Windows'], ['tech','Other Tech']];
    const classify = (title, slug) => {
      const slugWords = slug.replace(/-/g, ' ');
      const name = title + ' ' + slugWords;
      const tags = [];
      if (/\b(excel|xlookup|vlookup|pivottable|power query|spreadsheet)\b/i.test(name)) tags.push('excel');
      if (/\b(windows|winui|powertoys|taskbar|kb\d{5,})\b/i.test(name)) tags.push('windows');
      if (/\b(ai|chatgpt|gemini|claude|openai|copilot|mistral|deepseek|perplexity|midjourney|elevenlabs|nemotron|skydive|lyria|pixverse|hydra|cora|cohere|gpt|llm|molmo|lumo|open weights)\b/i.test(name)) tags.push('ai');
      return tags.length ? tags : ['tech'];
    };
    const items = cards.map(card => {
      const title = card.querySelector('h3')?.textContent || '';
      const description = card.querySelector('p')?.textContent || '';
      const slug = card.querySelector('a')?.getAttribute('href') || '';
      return {card, text:(title + ' ' + description).toLocaleLowerCase(), tags:classify(title,slug)};
    });
    let active = 'all';
    const row = document.createElement('div');
    row.className = 'signal-topics';
    row.setAttribute('role','group');
    row.setAttribute('aria-label','Article topics');
    const buttons = topics.map(([key,label]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.setAttribute('aria-pressed',String(key === active));
      button.addEventListener('click',() => { active = key; filter(); });
      row.append(button);
      return [key,button];
    });
    search.prepend(row);
    function filter() {
      const words = input.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
      let count = 0;
      for (const {card,text,tags} of items) {
        const matches = (active === 'all' || tags.includes(active)) && words.every(word => text.includes(word));
        card.hidden = !matches;
        if (matches) count++;
      }
      for (const [key,button] of buttons) button.setAttribute('aria-pressed',String(key === active));
      result.textContent = count ? count + (count === 1 ? ' article' : ' articles') : 'No matches. Try another topic or keyword.';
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
