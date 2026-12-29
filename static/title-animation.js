(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduceMotion.matches) return;

  const directions = [
    { x: '-0.8em', y: '0' },
    { x: '0.8em', y: '0' },
    { x: '0', y: '-0.8em' },
    { x: '0', y: '0.8em' },
  ];
  const titleSelector = [
    '.site-title-text',
    'main > h1:not(.absolute)',
    'main article > header > h1',
    'main > section > h2',
  ].join(', ');

  const animateTitle = (element) => {
    const text = (element.dataset.titleAnimationText || element.textContent)
      .trim()
      .replace(/\s+/g, ' ');
    if (!text) return;

    element.dataset.titleAnimationText = text;
    const labelTarget = element.closest('a') || element;
    labelTarget.setAttribute('aria-label', text);
    const fragment = document.createDocumentFragment();

    Array.from(text).forEach((character, index) => {
      if (character === ' ') {
        fragment.append(document.createTextNode(' '));
        return;
      }

      const direction = directions[Math.floor(Math.random() * directions.length)];
      const letter = document.createElement('span');
      letter.className = 'title-animation-letter';
      letter.textContent = character;
      letter.setAttribute('aria-hidden', 'true');
      letter.style.setProperty('--title-x', direction.x);
      letter.style.setProperty('--title-y', direction.y);
      letter.style.setProperty('--title-index', index);
      fragment.append(letter);
    });

    element.textContent = '';
    element.append(fragment);
  };

  const animateTitles = () => {
    document.querySelectorAll(titleSelector).forEach(animateTitle);
  };

  animateTitles();
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) animateTitles();
  });
})();
