document.addEventListener('DOMContentLoaded', () => {
  const revealItems = document.querySelectorAll('.hero-copy, .hero-card, .card, .contact');

  revealItems.forEach((item, index) => {
    item.animate(
      [
        { opacity: 0, transform: 'translateY(12px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ],
      {
        duration: 500,
        delay: index * 80,
        fill: 'forwards',
        easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)'
      }
    );
  });
});
