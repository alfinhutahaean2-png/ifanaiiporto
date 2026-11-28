const viewer = document.querySelector('#image-viewer');
const enlarged = viewer.querySelector('img');
const title = viewer.querySelector('h2');

document.querySelectorAll('[data-image]').forEach((button) => {
  button.addEventListener('click', () => {
    title.textContent = button.dataset.title;
    enlarged.src = button.dataset.image;
    enlarged.alt = button.querySelector('img').alt;
    viewer.showModal();
  });
});

viewer.addEventListener('click', (event) => {
  if (event.target === viewer) viewer.close();
});

const videos = Array.from(document.querySelectorAll('video'));
videos.forEach((video) => {
  video.addEventListener('play', () => {
    videos.filter((other) => other !== video).forEach((other) => other.pause());
  });
});

if ('IntersectionObserver' in window) {
  const revealTargets = document.querySelectorAll([
    '.profile-inner > *',
    '.section-heading',
    '.experience-entry',
    '.skills-inner h2',
    '.skill-list > div',
    '.work-grid > article',
    '.instagram-copy',
    '.design-grid > article',
    '.video-grid > article',
  ].join(', '));

  const reveal = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;

      entry.target.classList.remove('motion-pending');
      observer.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px 92px 0px' });

  const viewportHeight = window.innerHeight;
  const belowViewport = Array.from(revealTargets).filter((target) =>
    target.getBoundingClientRect().top > viewportHeight
  );

  for (const target of belowViewport) {
    target.classList.add('motion-item', 'motion-pending');
    reveal.observe(target);
  }
}
