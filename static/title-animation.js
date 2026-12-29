(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduceMotion.matches) return;

  const directions = [
    { x: '-0.8em', y: '0' },
    { x: '0.8em', y: '0' },
    { x: '0', y: '-0.8em' },
    { x: '0', y: '0.8em' },
  ];
  const titleSelector = '.site-title-text, main h1:not(.absolute), main h2';

  const animateTitle = (element) => {
    const text = (element.dataset.titleAnimationText || element.textContent)
      .trim()
      .replace(/\s+/g, ' ');
    if (!text) {
      element.classList.remove('title-animation-pending');
      return;
    }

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

    element.classList.remove('title-animation-pending');
    element.classList.add('title-animation-active');
    element.textContent = '';
    element.append(fragment);
  };

  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        animateTitle(entry.target);
      });
    },
    { threshold: 0.1 },
  );

  const prepareTitles = () => {
    document.querySelectorAll(titleSelector).forEach((element) => {
      observer.unobserve(element);
      if (element.dataset.titleAnimationText) {
        element.textContent = element.dataset.titleAnimationText;
      }
      element.classList.remove(
        'title-animation-active',
        'title-animation-pending',
      );
      element.classList.add('title-animation-pending');
      observer.observe(element);
    });
  };

  prepareTitles();
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) prepareTitles();
  });
})();
