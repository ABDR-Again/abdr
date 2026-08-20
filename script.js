document.addEventListener('DOMContentLoaded', () => {
  // Progressive enhancement
  document.body.classList.add('js-enabled');

  const header = document.querySelector('.site-header');
  const menuBtn = document.querySelector('.menu-btn');
  const mobileMenu = document.querySelector('.mobile-menu');

  // Sticky header on scroll
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('is-sticky');
    } else {
      header.classList.remove('is-sticky');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Mobile menu accessibility
  if (menuBtn && mobileMenu) {
    const toggleMenu = (forceClose = false) => {
      const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
      const willOpen = forceClose ? false : !isExpanded;
      
      menuBtn.setAttribute('aria-expanded', String(willOpen));
      menuBtn.setAttribute('aria-label', willOpen ? 'Close menu' : 'Open menu');
      mobileMenu.classList.toggle('open', willOpen);
      
      if (willOpen) {
        // Focus trap or first item focus could be added here
        const firstLink = mobileMenu.querySelector('a');
        if(firstLink) firstLink.focus();
      }
    };

    menuBtn.addEventListener('click', () => toggleMenu());

    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => toggleMenu(true));
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
        toggleMenu(true);
        menuBtn.focus();
      }
    });
  }

  // Animations removed per user request
});
