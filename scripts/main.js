// scripts/main.js
// Subtle scroll reveals and interactive details

(function(){
  const observers = [];

  // Reveal on scroll
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    })
  },{threshold:0.12});

  document.querySelectorAll('[data-animate]').forEach(el=>revealObserver.observe(el));

  // Hover details: flowers/details appear — we add a gentle transform
  document.querySelectorAll('.grid-item').forEach(item=>{
    item.addEventListener('mouseenter',()=>{
      item.style.transform='translateY(-6px)';
      item.style.transition='transform .35s ease';
    });
    item.addEventListener('mouseleave',()=>{
      item.style.transform='none';
    });
  });

  // Airplane subtle parallax with scroll (reduced-motion respected)
  const airplane = document.querySelector('.airplane');
  if(airplane && window.matchMedia('(prefers-reduced-motion: no-preference)').matches){
    window.addEventListener('scroll',()=>{
      const scrolled = window.scrollY;
      const max = document.body.scrollHeight - window.innerHeight;
      const pct = scrolled / Math.max(1, max);
      // move the plane subtly along the top
      const offset = pct * 120; // percent
      airplane.style.transform = `translateX(${offset}vw)`;
    },{passive:true});
  }

  // Accessibility: enable keyboard focus styles for portfolio links
  document.addEventListener('keyup', (e) => {
    if(e.key === 'Tab') document.body.classList.add('using-keyboard');
  });

})();
